# Lab 12 · Vague prompt versus specific prompt
# What: Runs a vague and a specific prompt over the same complaints, then tests both replies with a format check, like testing code.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-prompting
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

COMPLAINTS = [
    "The hostel Wi-Fi drops every night after 10 pm, right when we study. We told the warden twice.",
    "My fee receipt shows 2,000 rupees more than I paid on 3 March. Accounts has not replied for two weeks.",
]
VAGUE = "Summarise this: {complaint}"
SPECIFIC = """<complaint>
{complaint}
</complaint>

You sort student complaints for a college welfare office. Staff read your reply on a phone.
Reply in exactly this format, three lines and nothing else:
Topic: one of hostel, library, fees, transport, other
Urgency: low, medium or high
Summary: one sentence of at most 20 words"""
TOPICS = {"hostel", "library", "fees", "transport", "other"}


def ask(prompt):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=[{"role": "user", "content": prompt}])
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    return reply.choices[0].message.content or ""


def follows_format(text):
    lines = [line.strip() for line in text.strip().splitlines() if line.strip()]
    return (len(lines) == 3 and lines[0].startswith("Topic:") and lines[1].startswith("Urgency:")
            and lines[2].startswith("Summary:") and lines[0][6:].strip().lower() in TOPICS)


passed = {"vague": 0, "specific": 0}
for number, complaint in enumerate(COMPLAINTS, start=1):
    print(f"\nComplaint {number}: {complaint}")
    for name, template in (("vague", VAGUE), ("specific", SPECIFIC)):
        answer = ask(template.format(complaint=complaint))
        ok = follows_format(answer)
        passed[name] += ok
        print(f"  {name} prompt ({'passes' if ok else 'fails'} the format check):")
        print("    " + answer.strip().replace("\n", "\n    "))

print(f"\nFormat check: vague {passed['vague']} of {len(COMPLAINTS)}, specific {passed['specific']} of {len(COMPLAINTS)}")
print("Only a reply in a fixed shape can be checked by code and passed to the next step.")
