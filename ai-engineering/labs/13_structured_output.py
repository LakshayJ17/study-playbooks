# Lab 13 · JSON you can trust
# What: Asks for JSON mode, then checks the shape and the meaning of every reply in Python before using it.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-structured-output
import json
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

SCHEMA = {
    "type": "object",
    "properties": {
        "role": {"type": "string"},
        "company": {"type": "string"},
        "city": {"type": "string"},
        "work_mode": {"type": "string", "enum": ["office", "remote", "hybrid"]},
        "years_experience": {"type": "integer"},
        "skills": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["role", "company", "city", "work_mode", "years_experience", "skills"],
}
POSTS = [
    "Kavya Tech, Pune: hiring a Junior Python Developer. Freshers welcome. Python, SQL and Git. Office five days a week.",
    "BlueRiver Analytics wants a Data Analyst with 2+ years of Excel, SQL and Power BI. Fully remote; team in Bengaluru.",
]
SYSTEM = "Extract details from the job post. Reply with one JSON object that matches this JSON Schema:\n" + json.dumps(SCHEMA)

print("A chatty reply is not JSON:")
try:
    json.loads('Sure! Here is the JSON: {"role": "Data Analyst"}')
except json.JSONDecodeError as error:
    print("  json.loads failed:", error)


def problems_in(job, post):
    problems = [f"{field} is missing" for field in SCHEMA["required"] if field not in job]
    if job.get("work_mode") not in SCHEMA["properties"]["work_mode"]["enum"]:
        problems.append(f"work_mode {job.get('work_mode')!r} is not allowed")
    if not isinstance(job.get("years_experience"), int):
        problems.append("years_experience is not a whole number")
    if str(job.get("company", "")).lower() not in post.lower():   # valid shape, but is it true?
        problems.append(f"company {job.get('company')!r} is not in the post")
    return problems


for number, post in enumerate(POSTS, start=1):
    try:
        reply = client.chat.completions.create(
            model=MODEL,
            messages=[{"role": "system", "content": SYSTEM}, {"role": "user", "content": post}],
            response_format={"type": "json_object"},
        )
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    text = reply.choices[0].message.content or ""
    print(f"\nPost {number} reply: {text}")
    try:
        job = json.loads(text)
    except json.JSONDecodeError as error:
        print("  not valid JSON:", error)
        continue
    problems = problems_in(job, post)
    print("  check:", "; ".join(problems) if problems else "looks right, safe to use")
