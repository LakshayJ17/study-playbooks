# Lab 23 · A router and a small chain
# What: A router sorts tickets into fees, exams or hostel and checks the label; a chain writes an outline, checks it in code, then writes the reply.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-agent-patterns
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

LABELS = ["fees", "exams", "hostel"]
TICKETS = ["I paid the semester fee twice through UPI. How do I get Rs 45,000 back?",
           "My hall ticket for the 14 March maths paper shows the wrong photo.",
           "The fan in room B-204 has not worked for three days."]
ROUTER = ("You sort college help-desk tickets. fees = payments, refunds, receipts. exams = hall tickets, dates, "
          "marks. hostel = rooms, mess, repairs. Reply with exactly one word: fees, exams or hostel.")


def ask(system, text):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=[
            {"role": "system", "content": system}, {"role": "user", "content": text}])
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    return (reply.choices[0].message.content or "").strip()


print("The router")
for ticket in TICKETS:
    said = ask(ROUTER, ticket)
    found = [label for label in LABELS if label in said.lower()]
    label = found[0] if len(found) == 1 else "general"   # no label or two labels: a safe default
    print(f"  {ticket}\n    model said {said[:60]!r} -> route to {label}")

print("\nThe chain: outline -> check -> reply")
outline = ask("Write an outline of 3 short bullet points for a polite reply to this ticket. Outline only.", TICKETS[1])
print("  outline:", outline)
words = len(outline.split())
print(f"  gate: {words} words, allowed 1 to 120 -> {'pass' if 0 < words <= 120 else 'fail'}")
if 0 < words <= 120:
    print("  reply:", ask("Turn this outline into a kind reply of at most 80 words.", f"Ticket: {TICKETS[1]}\nOutline:\n{outline}"))
else:
    print("  stopped early: a failed gate saves the cost of a bad second call")
