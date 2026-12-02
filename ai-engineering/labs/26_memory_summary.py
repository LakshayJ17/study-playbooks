# Lab 26 · Chat memory with a running summary
# What: When the chat history passes a token budget, older turns are folded into a short summary and only the last 2 turns stay word for word.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-agent-memory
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

BUDGET, KEEP_LAST = 150, 2
USER_TURNS = [
    "Hi, I am Asha. I run registrations for our college fest, TechUtsav, on 14 February.",
    "The entry fee is Rs 200 and we expect about 600 students.",
    "Suggest two ways to make the registration queue shorter.",
    "Write a two-line WhatsApp message asking volunteers to come at 8 am.",
    "Quick check: what is the entry fee and the date of the fest?",
]


def tokens(text):
    return len(text) // 4 + 1   # about 4 characters per token in English


def ask(system, messages):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=[{"role": "system", "content": system}] + messages)
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    return (reply.choices[0].message.content or "").strip()


summary, history = "", []
for turn, question in enumerate(USER_TURNS, start=1):
    history.append({"role": "user", "content": question})
    system = "Help a college fest team. At most 40 words." + (f"\nEarlier in this chat: {summary}" if summary else "")
    history.append({"role": "assistant", "content": ask(system, history)})
    size = tokens(summary) + sum(tokens(m["content"]) for m in history)
    print(f"Turn {turn}: {question}\n  assistant: {history[-1]['content']}\n  history about {size} tokens")
    if size > BUDGET and len(history) > 2 * KEEP_LAST:
        old, history = history[:-2 * KEEP_LAST], history[-2 * KEEP_LAST:]
        transcript = "\n".join(f"{m['role']}: {m['content']}" for m in old)
        summary = ask("Summarise this chat in at most 60 words. Keep names, numbers and dates.",
                      [{"role": "user", "content": f"Earlier summary: {summary or 'none'}\n{transcript}"}])
        print(f"  over {BUDGET}: folded {len(old)} old messages into the summary: {summary}")
