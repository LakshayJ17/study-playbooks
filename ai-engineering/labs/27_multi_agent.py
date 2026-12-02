# Lab 27 · An orchestrator and two workers
# What: An orchestrator splits a job into two briefs, two workers write their parts at the same time, a merger joins them; then one single call does the same job.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-multi-agent
import os
import sys
from concurrent.futures import ThreadPoolExecutor

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

FACTS = ("Tech fest 'Udaan', Saturday 14 March, main auditorium. 9:30 opening, 10:00 coding contest, 13:00 lunch, "
         "17:00 prizes. Fee Rs 100 by UPI, last date 10 March, college ID needed, teams of at most 3.")
JOB = "Write a short WhatsApp notice for students: the day's schedule and the registration rules."
WORKERS = {"schedule": "You write the schedule part of a notice: times and events, one line each.",
           "rules": "You write the registration rules part of a notice: fee, payment, last date, who can join."}
tokens_used = {}


def call(agent, system, text):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=[
            {"role": "system", "content": system}, {"role": "user", "content": text}])
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    tokens_used[agent] = reply.usage.prompt_tokens + reply.usage.completion_tokens
    return (reply.choices[0].message.content or "").strip()


plan_text = call("orchestrator", "Reply with exactly two lines: 'SCHEDULE: <brief>' and 'RULES: <brief>'.",
                 f"Job: {JOB}\nFacts: {FACTS}")
plan = {}
for line in plan_text.splitlines():
    label, _, brief = line.partition(":")
    if label.strip(" *-#").lower() in WORKERS and brief.strip():
        plan[label.strip(" *-#").lower()] = brief.strip()
if len(plan) < 2:   # model output is untrusted: fall back to a fixed split
    print("The plan did not have both lines, so the code uses its default split.")
    plan = {"schedule": "List the day's events with times.", "rules": "Explain fee, payment, last date, who can join."}

with ThreadPoolExecutor(max_workers=2) as pool:   # both workers at once: the wait is the slower one
    drafts = dict(zip(WORKERS, pool.map(lambda name: call(name, WORKERS[name], f"Brief: {plan[name]}\nFacts: {FACTS}"), WORKERS)))
notice = call("merger", "Join the parts into one clear notice. Keep every time, date and fee.",
              f"Schedule:\n{drafts['schedule']}\n\nRules:\n{drafts['rules']}")
print("Multi-agent notice:", notice[:200])
single = call("single", "You write short, clear notices for college students.", f"Job: {JOB}\nFacts: {FACTS}")
print("Single-call notice:", single[:200])

multi = sum(tokens_used[agent] for agent in ("orchestrator", "schedule", "rules", "merger"))
print(f"Tokens: multi-agent {multi} in 4 calls, single call {tokens_used['single']} in 1 call "
      f"({multi / tokens_used['single']:.1f} times as many)")
print("If the single notice is as good, the extra agents only added cost and waiting.")
