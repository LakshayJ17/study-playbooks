# Lab 36 · Measure your model server
# What: Sends 3 requests to any OpenAI-compatible server (Ollama, vLLM or a free service) and prints the waiting time and tokens per second, then the time to the first streamed token.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-local-serving
import os
import sys
import time

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
BASE_URL = os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1")
client = OpenAI(base_url=BASE_URL, api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

questions = ["Explain UPI in one sentence.", "Name two uses of a vector database.", "What is a GPU, in one line?"]
print("Server:", BASE_URL, "| Model:", MODEL)
total_seconds, total_tokens = 0.0, 0
try:
    for number, question in enumerate(questions, start=1):
        start = time.perf_counter()
        reply = client.chat.completions.create(model=MODEL, messages=[{"role": "user", "content": question}])
        seconds = time.perf_counter() - start
        tokens = reply.usage.completion_tokens
        total_seconds += seconds
        total_tokens += tokens
        print(f"Request {number}: {tokens} output tokens in {seconds:.2f} s = {tokens / seconds:.0f} tokens/s")
    print(f"Average over {len(questions)} requests: {total_seconds / len(questions):.2f} s each,"
          f" {total_tokens / total_seconds:.0f} tokens/s ({total_tokens} tokens in all)")

    start = time.perf_counter()
    stream = client.chat.completions.create(model=MODEL, stream=True,
                                            messages=[{"role": "user", "content": questions[0]}])
    first_token_after = None
    for chunk in stream:
        if chunk.choices and chunk.choices[0].delta.content and first_token_after is None:
            first_token_after = time.perf_counter() - start
    if first_token_after is None:
        sys.exit("The stream sent no text.")
    print(f"Streamed: first token after {first_token_after:.2f} s, all done after {time.perf_counter() - start:.2f} s")
except APIError as error:   # wrong key, free limit used up, unknown model, server not running
    sys.exit(f"AI service problem: {error.message} (see the Set up page)")
print("Change LLM_BASE_URL to compare servers: the code stays the same.")
