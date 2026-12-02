# Lab 21 · Cost at scale and caching
# What: Works out a day's tokens for 1,000 users, then sends the same long system prompt twice and reads the cached-token count, if the service reports one.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-production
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
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

users, messages_each, tokens_in, tokens_out = 1000, 20, 1500, 300
messages_a_day = users * messages_each
print(f"{users:,} users x {messages_each} messages = {messages_a_day:,} messages a day")
print(f"  input:  {messages_a_day * tokens_in:,} tokens a day")
print(f"  output: {messages_a_day * tokens_out:,} tokens a day")
PRICE_IN, PRICE_OUT = 1.00, 4.00   # an example paid price in $ per million tokens; check your provider's page
cost = messages_a_day * (tokens_in * PRICE_IN + tokens_out * PRICE_OUT) / 1_000_000
print(f"  at ${PRICE_IN:.2f} / ${PRICE_OUT:.2f} per million: ${cost:,.2f} a day, ${cost * 30:,.0f} a month")

RULES = ["Show your ID card at the {p}.", "The {p} is open 9 am to 6 pm.", "Complaints about the {p} go to the help desk within 7 days.",
         "Lost items found in the {p} are kept for 30 days.", "Phones stay on silent in the {p}."]
PLACES = ["library", "hostel", "canteen", "computer lab", "exam hall", "fees office", "bus service", "sports ground"]
POLICY = "You are the help desk of Sunrise College (fictional). Answer in one sentence from this policy:\n" + "\n".join(
    rule.format(p=place) for place in PLACES for rule in RULES * 4)
print(f"\nThe fixed policy (system prompt) has {len(POLICY.split()):,} words. Two questions, same policy:")
for question in ["How long do I have to complain about the hostel?", "When is the library open?"]:
    started = time.perf_counter()
    try:
        reply = client.chat.completions.create(model=MODEL, messages=[
            {"role": "system", "content": POLICY}, {"role": "user", "content": question}])
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    details = getattr(reply.usage, "prompt_tokens_details", None)
    cached = getattr(details, "cached_tokens", None)
    print(f"  {question}\n    {reply.choices[0].message.content}")
    cached_text = f"{cached:,}" if cached is not None else "not reported by this service"
    print(f"    {reply.usage.prompt_tokens:,} input tokens, cached: {cached_text}, "
          f"{time.perf_counter() - started:.2f} s")
print("Keep the fixed part first and the changing question last, so the start of the prompt can be reused.")
