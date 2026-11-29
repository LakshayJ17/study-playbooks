#!/usr/bin/env python3
"""A tiny fake of the Claude Messages API (and of Ollama, which speaks the same format), used only by tools/test_labs.py.

It lets the API labs run end to end with no key and no cost, through the real
`anthropic` SDK (pointed here with ANTHROPIC_BASE_URL). It also rejects requests
that the real API would reject for current models, so a lab that would fail for a
reader fails in the test too.

Replies (deterministic):
  * Every reply starts with an empty thinking block, like Claude Opus 5.5 does by
    default, so labs must pick out the text blocks instead of reading content[0].
  * output_config.format json_schema  -> a text block holding JSON built from the schema
    (strings "mock <field>", integers 1, numbers 1.5, booleans true, arrays of 1 item,
    enums -> first value).
  * tools given -> round r (r = number of tool_result turns so far) calls tools[r] with an
    input built from its schema (CANNED below, else from the schema), until every tool has
    been called once; then a final text answer that quotes the last tool result.
  * otherwise -> "(mock reply) ..." text that echoes the start of the last user message,
    and cites [1] when the prompt contains numbered sources like "[1]".
  * usage numbers are about 1 token per 4 characters. A request with cache_control
    reports cache_creation_input_tokens the first time and cache_read_input_tokens
    when the same system prompt comes again.
  * stream: true is answered with server-sent events.
"""
import hashlib, json, math, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

MODELS = {'claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5', 'claude-fable-5-2', 'claude-opus-5', 'claude-sonnet-5',
          'qwen2.5:7b', 'qwen2.5:3b'}   # the last two stand in for the free local models served by Ollama
CANNED = {  # nice inputs for tool parameters the labs use, by parameter name
    'expression': '23 * 17', 'a': 23, 'b': 17, 'query': 'refund policy', 'city': 'Pune',
    'topic': 'attendance', 'student_id': 'S102', 'order_id': 'A-1001', 'text': 'hello world',
    'question': 'What is the refund policy?', 'name': 'Asha', 'path': 'notes.txt', 'filename': 'notes.txt',
    'days': 3, 'amount': 1200, 'unit': 'celsius', 'note': 'Revise lesson 8',
}
REQUESTS = []          # every request body, for tests to inspect
_cache_seen = set()
_lock = threading.Lock()


def toks(obj):
    return max(1, math.ceil(len(json.dumps(obj) if not isinstance(obj, str) else obj) / 4))


def from_schema(s, name='value'):
    t = s.get('type')
    if 'enum' in s:
        return s['enum'][0]
    if name in CANNED and t in (None, 'string', 'integer', 'number') and not isinstance(CANNED[name], dict):
        v = CANNED[name]
        if t == 'string':
            return str(v)
        if t in ('integer', 'number') and isinstance(v, (int, float)):
            return v
    if t == 'object' or 'properties' in s:
        return {k: from_schema(v, k) for k, v in s.get('properties', {}).items()}
    if t == 'array':
        return [from_schema(s.get('items', {'type': 'string'}), name)]
    if t == 'integer':
        return 1
    if t == 'number':
        return 1.5
    if t == 'boolean':
        return True
    return f'mock {name}'


def text_of(content):
    if isinstance(content, str):
        return content
    out = []
    for b in content or []:
        if isinstance(b, dict):
            if b.get('type') == 'text':
                out.append(b.get('text', ''))
            elif b.get('type') == 'tool_result':
                c = b.get('content')
                out.append(c if isinstance(c, str) else text_of(c))
    return '\n'.join(out)


def check(body):
    """Return an error message for requests the real API rejects, else None."""
    model = body.get('model')
    if model not in MODELS:
        return f'model: unknown model "{model}"'
    if 'max_tokens' not in body:
        return 'max_tokens: field required'
    for k in ('temperature', 'top_p', 'top_k'):
        if k in body:
            return f'{k}: sampling parameters are not supported for this model'
    tc = body.get('tool_choice') or {}
    if tc.get('type') in ('any', 'tool'):
        return 'tool_choice: type "tool" and "any" are not supported for this model.'
    th = body.get('thinking') or {}
    if th.get('type') == 'disabled' or 'budget_tokens' in th:
        return 'thinking: this model only supports adaptive thinking'
    msgs = body.get('messages') or []
    if not msgs or msgs[0].get('role') != 'user':
        return 'messages: first message must use the "user" role'
    if msgs[-1].get('role') == 'assistant':
        return 'messages: assistant message prefill is not supported for this model'
    seen_ids = set()
    for m in msgs:
        c = m.get('content')
        if isinstance(c, list):
            for b in c:
                if not isinstance(b, dict):
                    continue
                if b.get('type') == 'tool_use':
                    seen_ids.add(b.get('id'))
                if b.get('type') == 'tool_result' and b.get('tool_use_id') not in seen_ids:
                    return f'messages: tool_result {b.get("tool_use_id")} has no matching tool_use'
    return None


def reply(body):
    msgs = body['messages']
    thinking = {'type': 'thinking', 'thinking': '', 'signature': 'mock-signature'}
    fmt = ((body.get('output_config') or {}).get('format') or {})
    tools = [t for t in body.get('tools') or [] if 'input_schema' in t]
    rounds = sum(1 for m in msgs if m['role'] == 'user' and isinstance(m.get('content'), list)
                 and any(isinstance(b, dict) and b.get('type') == 'tool_result' for b in m['content']))
    last_user = text_of(msgs[-1].get('content'))
    prompt_text = json.dumps(body.get('system', '')) + ' ' + ' '.join(text_of(m.get('content')) for m in msgs)
    stop = 'end_turn'
    if fmt.get('type') == 'json_schema':
        blocks = [thinking, {'type': 'text', 'text': json.dumps(from_schema(fmt['schema'], 'result'))}]
    elif tools and rounds < len(tools):
        t = tools[rounds]
        blocks = [thinking, {'type': 'tool_use', 'id': f'toolu_mock_{rounds + 1:02d}', 'name': t['name'],
                             'input': from_schema(t['input_schema'], t['name'])}]
        stop = 'tool_use'
    elif tools:
        blocks = [thinking, {'type': 'text', 'text': f'(mock final answer) The tool said: {last_user[:80]}'}]
    else:
        cite = ' [1]' if '[1]' in prompt_text else ''
        first = ' '.join(last_user.split())[:60]
        blocks = [thinking, {'type': 'text', 'text': f'(mock reply) You asked: "{first}". Here is a short answer{cite}.'}]
    usage = {'input_tokens': toks(prompt_text), 'output_tokens': toks(json.dumps(blocks[1:])),
             'cache_creation_input_tokens': 0, 'cache_read_input_tokens': 0}
    if 'cache_control' in json.dumps(body):
        key = hashlib.sha1(json.dumps(body.get('system', ''), sort_keys=True).encode()).hexdigest()
        n = toks(json.dumps(body.get('system', '')))
        with _lock:
            if key in _cache_seen:
                usage['cache_read_input_tokens'] = n
            else:
                usage['cache_creation_input_tokens'] = n
                _cache_seen.add(key)
        usage['input_tokens'] = max(1, usage['input_tokens'] - n)
    return {'id': 'msg_mock_' + hashlib.sha1(prompt_text.encode()).hexdigest()[:12], 'type': 'message', 'role': 'assistant',
            'model': body['model'], 'content': blocks, 'stop_reason': stop, 'stop_sequence': None, 'stop_details': None,
            'usage': usage}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _send(self, code, obj):
        data = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('content-type', 'application/json')
        self.send_header('request-id', 'req_mock')
        self.send_header('content-length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        n = int(self.headers.get('content-length') or 0)
        try:
            body = json.loads(self.rfile.read(n) or b'{}')
        except json.JSONDecodeError:
            return self._send(400, {'type': 'error', 'error': {'type': 'invalid_request_error', 'message': 'bad JSON'}})
        path = self.path.split('?')[0]
        with _lock:
            REQUESTS.append({'path': path, 'body': body})
        if path == '/v1/messages/count_tokens':
            return self._send(200, {'input_tokens': toks(json.dumps(body.get('messages', [])) + json.dumps(body.get('system', '')))})
        if path != '/v1/messages':
            return self._send(404, {'type': 'error', 'error': {'type': 'not_found_error', 'message': path}})
        err = check(body)
        if err:
            return self._send(400, {'type': 'error', 'error': {'type': 'invalid_request_error', 'message': err}})
        msg = reply(body)
        if not body.get('stream'):
            return self._send(200, msg)
        self.send_response(200)
        self.send_header('content-type', 'text/event-stream')
        self.send_header('cache-control', 'no-cache')
        self.end_headers()

        def ev(kind, data):
            self.wfile.write(f'event: {kind}\ndata: {json.dumps(data)}\n\n'.encode())
            self.wfile.flush()
        start = dict(msg, content=[], stop_reason=None, usage=dict(msg['usage'], output_tokens=1))
        ev('message_start', {'type': 'message_start', 'message': start})
        for i, b in enumerate(msg['content']):
            if b['type'] == 'text':
                ev('content_block_start', {'type': 'content_block_start', 'index': i, 'content_block': {'type': 'text', 'text': ''}})
                words = b['text'].split(' ')
                for j, w in enumerate(words):
                    ev('content_block_delta', {'type': 'content_block_delta', 'index': i,
                                               'delta': {'type': 'text_delta', 'text': w + (' ' if j < len(words) - 1 else '')}})
            elif b['type'] == 'thinking':
                ev('content_block_start', {'type': 'content_block_start', 'index': i, 'content_block': {'type': 'thinking', 'thinking': '', 'signature': ''}})
                ev('content_block_delta', {'type': 'content_block_delta', 'index': i, 'delta': {'type': 'signature_delta', 'signature': b['signature']}})
            else:
                ev('content_block_start', {'type': 'content_block_start', 'index': i, 'content_block': dict(b, input={})})
                ev('content_block_delta', {'type': 'content_block_delta', 'index': i,
                                           'delta': {'type': 'input_json_delta', 'partial_json': json.dumps(b['input'])}})
            ev('content_block_stop', {'type': 'content_block_stop', 'index': i})
        ev('message_delta', {'type': 'message_delta', 'delta': {'stop_reason': msg['stop_reason'], 'stop_sequence': None},
                             'usage': {'output_tokens': msg['usage']['output_tokens']}})
        ev('message_stop', {'type': 'message_stop'})


def start(port=0):
    srv = ThreadingHTTPServer(('127.0.0.1', port), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


if __name__ == '__main__':
    s = start(8765)
    print('mock Claude API on http://127.0.0.1:8765 (Ctrl+C to stop)')
    try:
        threading.Event().wait()
    except KeyboardInterrupt:
        s.shutdown()
