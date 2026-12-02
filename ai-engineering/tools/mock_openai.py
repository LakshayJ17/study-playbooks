#!/usr/bin/env python3
"""A tiny fake of an OpenAI-compatible chat completions API (as Groq, Gemini and OpenRouter
offer), used only by `tools/test_labs.py --openai-mock`.

It lets the model labs run through the free-cloud path of labs/llm.py (LLM_PROVIDER=groq,
gemini or openrouter, pointed here with LLM_BASE_URL) with no key and no cost.

How it answers: each request is turned back into the Messages API shape and answered by
tools/mock_claude.py, so the text, tool calls and token counts are the same as in the other
test modes (minus the thinking block, which these providers do not send). It rejects what
the real providers reject: a missing or wrong key (401), an unknown model (404), a tool
message that answers no tool call (400). The model "mock-rate-limited" always gets 429.
"""
import json, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import mock_claude

KEY = 'mock-key'
MODELS = {'llama-3.3-70b-versatile', 'gemini-3.8-flash', 'google/gemma-4-31b-it:free', 'mock-rate-limited'}
REQUESTS = []          # every request (path, body, authorization header), for tests to inspect
_lock = threading.Lock()


def check(body):
    """Return (status, message) for requests a real provider rejects, else None."""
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
            return 400, f'messages: {role} content must be text here'
    for t in body.get('tools') or []:
        if t.get('type') != 'function' or 'parameters' not in t.get('function', {}):
            return 400, 'tools: each tool must be {"type": "function", "function": {..., "parameters": {...}}}'
    if not isinstance(body.get('max_tokens', 1), int) or body.get('max_tokens', 1) > 8192:
        return 400, 'max_tokens: too large for this model'
    return None


def to_messages_api(body):
    """OpenAI chat body -> Messages API body, so mock_claude can answer it."""
    system, msgs = '', []
    for m in body['messages']:
        if m['role'] == 'system':
            system = m['content']
        elif m['role'] == 'tool':
            block = {'type': 'tool_result', 'tool_use_id': m['tool_call_id'], 'content': m['content']}
            if msgs and msgs[-1]['role'] == 'user' and isinstance(msgs[-1]['content'], list):
                msgs[-1]['content'].append(block)   # all results of one round go in one user turn
            else:
                msgs.append({'role': 'user', 'content': [block]})
        elif m['role'] == 'assistant' and m.get('tool_calls'):
            blocks = [{'type': 'text', 'text': m['content']}] if m.get('content') else []
            blocks += [{'type': 'tool_use', 'id': c['id'], 'name': c['function']['name'],
                        'input': json.loads(c['function']['arguments'])} for c in m['tool_calls']]
            msgs.append({'role': 'assistant', 'content': blocks})
        else:
            msgs.append({'role': m['role'], 'content': m['content']})
    out = {'model': 'qwen2.5:7b', 'max_tokens': body.get('max_tokens', 1024), 'messages': msgs}
    if system:
        out['system'] = system
    if body.get('tools'):
        out['tools'] = [{'name': t['function']['name'], 'description': t['function'].get('description', ''),
                         'input_schema': t['function']['parameters']} for t in body['tools']]
    return out


def reply(body):
    msg = mock_claude.reply(to_messages_api(body))
    text = ''.join(b['text'] for b in msg['content'] if b['type'] == 'text')
    calls = [{'id': b['id'], 'type': 'function', 'function': {'name': b['name'], 'arguments': json.dumps(b['input'])}}
             for b in msg['content'] if b['type'] == 'tool_use']
    message = {'role': 'assistant', 'content': text or None}
    if calls:
        message['tool_calls'] = calls
    u = msg['usage']
    return {'id': 'chatcmpl-mock', 'object': 'chat.completion', 'model': body['model'],
            'choices': [{'index': 0, 'message': message, 'finish_reason': 'tool_calls' if calls else 'stop'}],
            'usage': {'prompt_tokens': u['input_tokens'], 'completion_tokens': u['output_tokens'],
                      'total_tokens': u['input_tokens'] + u['output_tokens']}}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _send(self, code, obj):
        data = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header('content-type', 'application/json')
        self.send_header('content-length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _error(self, code, message):
        self._send(code, {'error': {'message': message, 'type': 'invalid_request_error', 'code': code}})

    def do_POST(self):
        n = int(self.headers.get('content-length') or 0)
        try:
            body = json.loads(self.rfile.read(n) or b'{}')
        except json.JSONDecodeError:
            return self._error(400, 'bad JSON')
        path = self.path.split('?')[0]
        with _lock:
            REQUESTS.append({'path': path, 'body': body, 'auth': self.headers.get('authorization', '')})
        if path != '/v1/chat/completions':
            return self._error(404, f'unknown path {path}')
        if self.headers.get('authorization') != f'Bearer {KEY}':
            return self._error(401, 'Invalid API Key')
        err = check(body)
        if err:
            return self._error(*err)
        self._send(200, reply(body))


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
