#!/usr/bin/env python3
"""A tiny fake of an OpenAI-compatible chat completions API (what Groq, Gemini, OpenRouter and
Ollama offer), used only by tools/test_labs.py. No key, no cost, no real model.

Replies (deterministic):
  * response_format json_object -> JSON built from the first JSON Schema found in the system
    prompt (strings "mock <field>" or CANNED values, integers 1, numbers 1.5, booleans true,
    arrays of 1 item, enums -> first value); with no schema there, {"answer": "mock answer"}.
  * tools given -> round r (r = assistant turns with tool_calls so far) calls tools[r] with
    arguments built from its parameters schema, until every tool was called once; then a final
    text "(mock final answer) The tool said: <start of the last tool message>".
  * otherwise -> '(mock reply) You asked: "<start of the last user message>". Here is a short
    answer.' with " [1]" added when the prompt holds numbered sources.
  * usage: about 1 token per 4 characters; a system prompt over 4,000 characters seen before is
    reported as usage.prompt_tokens_details.cached_tokens. finish_reason: stop or tool_calls.
  * stream: true -> server-sent events, one chunk per word, then [DONE].
  * POST /v1/embeddings -> one 256-number vector per input text: each word (lower case, common
    words skipped) adds 1 at a fixed spot, so texts that share words point the same way.
It rejects what real services reject: a wrong key (401), an unknown model (404), a tool message
that answers no tool call (400). The model "mock-rate-limited" always gets 429.
"""
import json, math, re, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

KEY = 'mock-key'
KEYS = {KEY, 'ollama'}   # Ollama accepts any key; the labs tell Ollama users to send "ollama"
MODELS = {'openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen2.5:7b-instruct-q8_0', 'gemini-3.8-flash', 'google/gemma-4-31b-it:free', 'qwen2.5:7b', 'mock-rate-limited'}
CANNED = {  # nice values for parameter names the labs use
    'expression': '23 * 17', 'city': 'Pune', 'student_id': 'S102', 'order_id': 'A-1001', 'days': 3,
    'amount': 1200, 'note': 'Revise lesson 8', 'subject': 'maths', 'name': 'Asha', 'people': 3,
    'query': 'hostel fee fine',
}
EMBED_MODELS = {'gemini-embedding-001', 'nomic-embed-text', 'text-embedding-3-small'}
REQUESTS = []          # every request (path, body), for tests to inspect
_systems_seen = set()  # a long system prompt seen before counts as cached, like real prompt caching
_lock = threading.Lock()


def toks(text):
    return max(1, math.ceil(len(text) / 4))


def from_schema(s, name='value'):
    t = s.get('type')
    if 'enum' in s:
        return s['enum'][0]
    if name in CANNED and t in ('string', 'integer', 'number'):
        v = CANNED[name]
        return str(v) if t == 'string' else v if isinstance(v, (int, float)) else 1
    if t == 'object' or 'properties' in s:
        return {k: from_schema(v, k) for k, v in s.get('properties', {}).items()}
    if t == 'array':
        return [from_schema(s.get('items', {'type': 'string'}), name)]
    return {'integer': 1, 'number': 1.5, 'boolean': True}.get(t, f'mock {name}')


def schema_in(text):
    """The first JSON object in the text that looks like a JSON Schema (has "properties")."""
    for start in [m.start() for m in re.finditer(r'\{', text)]:
        try:
            obj, _ = json.JSONDecoder().raw_decode(text[start:])
        except ValueError:
            continue
        if isinstance(obj, dict) and 'properties' in obj:
            return obj
    return None


def check(body):
    """Return (status, message) for requests a real service rejects, else None."""
    if body.get('model') not in MODELS:
        return 404, f'The model `{body.get("model")}` does not exist or you do not have access to it.'
    if body['model'] == 'mock-rate-limited':
        return 429, 'Rate limit reached for requests per day. Please try again later.'
    msgs = body.get('messages') or []
    if not msgs:
        return 400, 'messages: must not be empty'
    open_calls = set()
    for m in msgs:
        role = m.get('role')
        if role not in ('system', 'user', 'assistant', 'tool'):
            return 400, f'messages: unknown role {role!r}'
        if role == 'tool':
            if m.get('tool_call_id') not in open_calls:
                return 400, f'messages: tool message {m.get("tool_call_id")} answers no tool call'
            open_calls.discard(m['tool_call_id'])
            continue
        if open_calls:
            return 400, 'messages: every tool call needs a tool message right after it'
        if role == 'assistant':
            open_calls = {c['id'] for c in m.get('tool_calls') or []}
            if m.get('content') is None and not open_calls:
                return 400, 'messages: an assistant message needs content or tool_calls'
        elif not isinstance(m.get('content'), str):
            return 400, f'messages: {role} content must be text'
    for t in body.get('tools') or []:
        if t.get('type') != 'function' or 'parameters' not in t.get('function', {}):
            return 400, 'tools: each tool must be {"type": "function", "function": {..., "parameters": {...}}}'
    return None


def reply(body):
    msgs = body['messages']
    tools = body.get('tools') or []
    system = ' '.join(m['content'] for m in msgs if m['role'] == 'system')
    prompt = ' '.join(m.get('content') or '' for m in msgs)
    rounds = sum(1 for m in msgs if m['role'] == 'assistant' and m.get('tool_calls'))
    last = msgs[-1].get('content') or ''
    calls = []
    if (body.get('response_format') or {}).get('type') == 'json_object':
        schema = schema_in(system)
        text = json.dumps(from_schema(schema, 'result') if schema else {'answer': 'mock answer'})
    elif tools and rounds < len(tools):
        f = tools[rounds]['function']
        calls = [{'id': f'call_mock_{rounds + 1:02d}', 'type': 'function',
                  'function': {'name': f['name'], 'arguments': json.dumps(from_schema(f['parameters'], f['name']))}}]
        text = None
    elif tools:
        text = f'(mock final answer) The tool said: {last[:80]}'
    else:
        cite = ' [1]' if '[1]' in prompt or 'id="1"' in prompt else ''
        text = f'(mock reply) You asked: "{" ".join(last.split())[:60]}". Here is a short answer{cite}.'
    message = {'role': 'assistant', 'content': text}
    if calls:
        message['tool_calls'] = calls
    used_in, used_out = toks(prompt + json.dumps(tools)), toks(text or json.dumps(calls))
    cached = 0
    if len(system) > 4000:
        with _lock:
            cached = toks(system) // 64 * 64 if system in _systems_seen else 0   # whole blocks of tokens, as services do
            _systems_seen.add(system)
    usage = {'prompt_tokens': used_in, 'completion_tokens': used_out, 'total_tokens': used_in + used_out,
             'prompt_tokens_details': {'cached_tokens': cached}}
    return {'id': 'chatcmpl-mock', 'object': 'chat.completion', 'created': 0, 'model': body['model'],
            'choices': [{'index': 0, 'message': message, 'finish_reason': 'tool_calls' if calls else 'stop'}],
            'usage': usage}


STOP = set("a an the is are was were be of to in on at for and or by it this i my me will do does what how much "
           "can if there with from as".split())


def embed(text):
    vector = [0.0] * 256
    for word in re.findall(r'[a-z0-9]+', text.lower()):
        if word not in STOP:
            vector[sum(map(ord, word)) * 31 % 256] += 1.0
    return vector


def embeddings(body):
    if body.get('model') not in EMBED_MODELS:
        return 404, {'error': {'message': f'The model `{body.get("model")}` does not exist or is not an embedding model.', 'code': 404}}
    texts = body.get('input')
    texts = [texts] if isinstance(texts, str) else texts
    if not texts or not all(isinstance(t, str) and t for t in texts):
        return 400, {'error': {'message': 'input: give one text or a list of texts', 'code': 400}}
    return 200, {'object': 'list', 'model': body['model'],
                 'data': [{'object': 'embedding', 'index': i, 'embedding': embed(t)} for i, t in enumerate(texts)],
                 'usage': {'prompt_tokens': sum(toks(t) for t in texts), 'total_tokens': sum(toks(t) for t in texts)}}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _send(self, code, obj, headers=()):
        data = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('content-type', 'application/json')
        for k, v in headers:
            self.send_header(k, v)
        self.send_header('content-length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _error(self, code, message):
        headers = [('retry-after-ms', '10')] if code == 429 else []   # keep the client's retries quick
        self._send(code, {'error': {'message': message, 'type': 'invalid_request_error', 'code': code}}, headers)

    def do_POST(self):
        n = int(self.headers.get('content-length') or 0)
        try:
            body = json.loads(self.rfile.read(n) or b'{}')
        except json.JSONDecodeError:
            return self._error(400, 'bad JSON')
        path = self.path.split('?')[0]
        with _lock:
            REQUESTS.append({'path': path, 'body': body})
        if path not in ('/v1/chat/completions', '/v1/embeddings'):
            return self._error(404, f'unknown path {path}')
        if self.headers.get('authorization', '').removeprefix('Bearer ') not in KEYS:
            return self._error(401, 'Invalid API Key')
        if path == '/v1/embeddings':
            return self._send(*embeddings(body))
        err = check(body)
        if err:
            return self._error(*err)
        out = reply(body)
        if not body.get('stream'):
            return self._send(200, out)
        self.send_response(200)
        self.send_header('content-type', 'text/event-stream')
        self.end_headers()
        words = (out['choices'][0]['message']['content'] or '').split(' ')
        for i, w in enumerate(words):
            piece = w + (' ' if i < len(words) - 1 else '')
            chunk = {'id': out['id'], 'object': 'chat.completion.chunk', 'created': 0, 'model': out['model'],
                     'choices': [{'index': 0, 'delta': {'content': piece}, 'finish_reason': None}]}
            self.wfile.write(f'data: {json.dumps(chunk)}\n\n'.encode())
        end = {'id': out['id'], 'object': 'chat.completion.chunk', 'created': 0, 'model': out['model'],
               'choices': [{'index': 0, 'delta': {}, 'finish_reason': 'stop'}]}
        self.wfile.write(f'data: {json.dumps(end)}\n\ndata: [DONE]\n\n'.encode())


def start(port=0):
    srv = ThreadingHTTPServer(('127.0.0.1', port), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


if __name__ == '__main__':
    s = start(8766)
    print('mock OpenAI-compatible API on http://127.0.0.1:8766/v1 (Ctrl+C to stop)')
    try:
        threading.Event().wait()
    except KeyboardInterrupt:
        s.shutdown()
