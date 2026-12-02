# Lab 29 · A small AI backend with a cache and a rate limit
# What: A web server in front of the model: POST /ask returns JSON and caches repeats, /ask/stream streams, input is checked, each client gets 4 requests a minute.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-ship-ai-app
import json
import os
import sys
import threading
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

RATE_LIMIT = 4
SYSTEM = {"role": "system", "content": "Answer engineering students in at most 40 words."}
cache, recent, lock = {}, {}, threading.Lock()


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_json(self, code, payload):
        data = json.dumps(payload).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        now, who = time.time(), self.client_address[0]
        with lock:
            recent[who] = [t for t in recent.get(who, []) if now - t < 60] + [now]
            if len(recent[who]) > RATE_LIMIT:
                print("  [server] 429 rate limit")
                return self.send_json(429, {"error": "too many requests, try again in a minute"})
        try:
            question = str(json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0)))).get("question", ""))
        except (ValueError, AttributeError):
            question = ""
        if not question.strip() or len(question) > 500:   # check before spending tokens
            print("  [server] 400 bad question")
            return self.send_json(400, {"error": "send a question of 1 to 500 characters"})
        key = " ".join(question.lower().split())
        messages = [SYSTEM, {"role": "user", "content": question}]
        try:
            if self.path == "/ask/stream":
                stream = client.chat.completions.create(model=MODEL, messages=messages, stream=True)
                self.send_response(200)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.end_headers()
                for chunk in stream:
                    if chunk.choices and chunk.choices[0].delta.content:
                        self.wfile.write(chunk.choices[0].delta.content.encode())
                        self.wfile.flush()
                print("  [server] 200 streamed")
                return
            if key in cache:
                print("  [server] 200 cache hit, no model call")
                return self.send_json(200, {"answer": cache[key], "cached": True})
            reply = client.chat.completions.create(model=MODEL, messages=messages)
        except APIError as error:   # never pass the raw error (or any secret) to the caller
            print(f"  [server] 502 model error: {type(error).__name__}")
            return self.send_json(502, {"error": "the model is not available, try again later"})
        cache[key] = reply.choices[0].message.content
        print(f"  [server] 200 cache miss, {reply.usage.prompt_tokens} in + {reply.usage.completion_tokens} out tokens")
        self.send_json(200, {"answer": cache[key], "cached": False})


def post(path, question):
    request = urllib.request.Request(BASE + path, data=json.dumps({"question": question}).encode(),
                                     headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=120) as reply:
            body = reply.read().decode()
            return reply.status, body if path.endswith("stream") else json.loads(body)
    except urllib.error.HTTPError as error:
        return error.code, json.loads(error.read())


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)   # port 0: the system picks a free port
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{server.server_address[1]}"
for path, question in [("/ask", "What is RAG?"), ("/ask", "  what is rag? "), ("/ask", "   "),
                       ("/ask/stream", "Explain tokens in one line."), ("/ask", "What is an embedding?")]:
    print(f"POST {path} {json.dumps({'question': question})}")
    status, body = post(path, question)
    print(f"  status {status}, body: {json.dumps(body)[:150]}\n")
server.shutdown()
print(f"Server stopped. The cache holds {len(cache)} answer(s); the repeat cost nothing.")
