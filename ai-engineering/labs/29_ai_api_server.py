"""Lab 29 · A small AI backend with a cache and a rate limit

What it shows: a web server (Python's own http.server) in front of the model. POST /ask returns
    JSON and caches repeated questions; POST /ask/stream sends the answer piece by piece. The
    server checks input, limits each client to 4 requests a minute, logs tokens and cost, and
    never sends the API key out. The same script starts the server, calls it 5 times, and stops it.
    Free by default (a model on your laptop); add --claude for Claude.
Run it:  python3 29_ai_api_server.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import json
import threading
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from llm import API_ERRORS, cost_note, create, describe, make_client, prompt_tokens, stream, text_of

RATE_LIMIT = 4          # requests per client in any 60 seconds
SYSTEM = "You answer questions from engineering students in at most 40 words."
client = make_client()  # the key (with --claude) stays inside the server, read from the environment
cache = {}              # normalised question -> answer
recent = {}             # client address -> times of its recent requests
lock = threading.Lock() # the server runs each request in its own thread


def normalise(question):
    return " ".join(question.lower().split())   # "  What is RAG? " and "what is rag?" match


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass   # silence the default log; we print our own, with tokens and cost

    def send_json(self, code, payload, extra_headers=()):
        data = json.dumps(payload).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        for name, value in extra_headers:
            self.send_header(name, value)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path not in ("/ask", "/ask/stream"):
            return self.send_json(404, {"error": "unknown path"})
        now, who = time.time(), self.client_address[0]
        with lock:   # rate limit: keep only the last 60 seconds of this client's requests
            recent[who] = [t for t in recent.get(who, []) if now - t < 60] + [now]
            too_many = len(recent[who]) > RATE_LIMIT
        if too_many:
            print(f"  [server] {self.path} 429 rate limit: more than {RATE_LIMIT} requests a minute")
            return self.send_json(429, {"error": "too many requests, try again in a minute"}, [("Retry-After", "60")])
        try:
            question = str(json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0)))).get("question", ""))
        except (ValueError, AttributeError):
            question = ""
        if not question.strip() or len(question) > 500:   # input check before spending tokens
            print(f"  [server] {self.path} 400 bad question")
            return self.send_json(400, {"error": "send a question of 1 to 500 characters"})
        key = normalise(question)
        try:
            if self.path == "/ask/stream":
                return self.answer_streaming(question)
            if key in cache:
                print("  [server] /ask 200 cache hit, no model call, cost $0")
                return self.send_json(200, {"answer": cache[key], "cached": True})
            response = create(client, max_tokens=16000, system=SYSTEM, messages=[{"role": "user", "content": question}])
        except API_ERRORS as e:   # never show the model's raw error (or any secret) to the caller
            print(f"  [server] {self.path} 502 model error: {type(e).__name__}")
            return self.send_json(502, {"error": "the model is not available, try again later"})
        cache[key] = text_of(response).strip()
        tokens_in, tokens_out = prompt_tokens(response.usage), response.usage.output_tokens
        print(f"  [server] /ask 200 cache miss, {tokens_in} in + {tokens_out} out, {cost_note(tokens_in, tokens_out)}")
        self.send_json(200, {"answer": cache[key], "cached": False})

    def answer_streaming(self, question):
        with stream(client, max_tokens=16000, system=SYSTEM, messages=[{"role": "user", "content": question}]) as live:
            self.send_response(200)   # only after the model accepted the request
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()   # no Content-Length: the reader reads until the server closes
            for piece in live.text_stream:
                self.wfile.write(piece.encode())
                self.wfile.flush()   # send each piece now, do not wait for the whole answer
            usage = live.get_final_message().usage
        print(f"  [server] /ask/stream 200 streamed, {prompt_tokens(usage)} in + {usage.output_tokens} out")


def post(path, question):
    """The caller's side: what a web page or app would do. Returns (status code, body)."""
    request = urllib.request.Request(BASE + path, data=json.dumps({"question": question}).encode(),
                                     headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=600) as reply:
            if path.endswith("/stream"):
                pieces, started = [], time.perf_counter()
                while piece := reply.read1(1024):   # read whatever has arrived so far
                    pieces.append(piece.decode(errors="replace"))
                print(f"  got {len(pieces)} pieces in {time.perf_counter() - started:.1f} s")
                return reply.status, "".join(pieces)
            return reply.status, json.loads(reply.read())
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read())


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)   # port 0: the system picks a free port
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{server.server_address[1]}"
print(describe())
print(f"Server started at {BASE}\n")

calls = [("Step 1: a new question", "/ask", "What is RAG?"),
         ("Step 2: the same question, typed differently", "/ask", "  what is rag? "),
         ("Step 3: an empty question", "/ask", "   "),
         ("Step 4: a streamed answer", "/ask/stream", "Explain tokens in one line."),
         ("Step 5: one request too many", "/ask", "What is an embedding?")]
for label, path, question in calls:
    print(f"{label}: POST {path} {json.dumps({'question': question})}")
    started = time.perf_counter()
    status, body = post(path, question)
    print(f"  status {status} after {time.perf_counter() - started:.2f} s")
    print(f"  body: {json.dumps(body)[:200]}")
    if isinstance(body, dict):
        print(f"  fields sent back: {sorted(body)} (no key, no token counts)")
    print()

server.shutdown()       # stop the server so the script ends by itself
server.server_close()
print(f"Server stopped. Cache holds {len(cache)} answer(s); the repeat cost nothing.")
