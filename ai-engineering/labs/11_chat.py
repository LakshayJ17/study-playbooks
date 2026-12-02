# Lab 11 · A chat in your terminal
# What: A multi-turn chat that streams each reply as it is written and re-sends the whole history every turn.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-first-call
import os
import sys

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

history = [{"role": "system", "content": "You are a friendly study buddy for a new graduate. Keep answers short."}]
print(f"Chat with {MODEL}. Type quit (or press Ctrl+D) to stop.")

while True:
    try:
        user_text = input("\nYou: ").strip()
    except EOFError:
        user_text = "quit"
    if user_text.lower() in ("quit", "exit"):
        break
    if not user_text:
        continue
    history.append({"role": "user", "content": user_text})
    print("Assistant: ", end="", flush=True)
    answer = ""
    try:
        stream = client.chat.completions.create(model=MODEL, messages=history, stream=True)
        for chunk in stream:
            piece = chunk.choices[0].delta.content if chunk.choices else None
            if piece:
                print(piece, end="", flush=True)
                answer += piece
    except APIError as error:
        sys.exit(f"\nAI service problem: {error.message} (see the Set up page)")
    print(f"\n  [this turn sent {len(history)} messages: the model has no memory, so the whole chat goes every time]")
    history.append({"role": "assistant", "content": answer})

print(f"\nGoodbye. The history holds {len(history)} messages.")
