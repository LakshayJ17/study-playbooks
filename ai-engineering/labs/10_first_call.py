# Lab 10 · Your first model call
# What: One request with the standard openai library, then the answer, why it stopped and the token counts.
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

question = "In two short sentences, what is an API? I am a new graduate."
try:
    reply = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": "You are a patient teacher. Use plain words and no jargon."},
            {"role": "user", "content": question},
        ],
    )
except APIError as error:   # wrong key, free limit used up, unknown model, no internet
    sys.exit(f"AI service problem: {error.message} (see the Set up page)")

print("Model:", MODEL)
print("You asked:", question)
print("Answer:", reply.choices[0].message.content)
print("finish_reason:", reply.choices[0].finish_reason, "(stop = finished, length = cut off by max_tokens)")
print("Tokens:", reply.usage.prompt_tokens, "in +", reply.usage.completion_tokens, "out")
print("The model keeps no memory: the next call knows nothing about this one.")
