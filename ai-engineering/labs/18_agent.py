# Lab 18 · A small study-planner agent
# What: An agent loop with three tools and a budget of 6 steps; your code asks you before the tool that saves something.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-agents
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

MAX_STEPS = 6
PENDING = {"S102": "Attention (45 min), Embeddings (40 min), RAG (40 min)"}
FREE_MINUTES = [("Monday", 60), ("Tuesday", 30), ("Wednesday", 60), ("Thursday", 45), ("Friday", 0)]
saved_plans = []


def tool(name, description, **params):
    return {"type": "function", "function": {"name": name, "description": description, "parameters": {
        "type": "object", "properties": {k: {"type": t} for k, t in params.items()}, "required": list(params)}}}


TOOLS = [tool("get_pending_lessons", "Lessons a student has not finished.", student_id="string"),
         tool("get_free_time", "Free minutes for each of the next 1 to 5 days.", days="integer"),
         tool("save_plan", "Save the final study plan as one short note. Needs the user's approval.", note="string")]


def approved(question):
    try:
        answer = input(f"  {question} [y/n] ")
    except EOFError:
        answer = ""
    if not sys.stdin.isatty():
        print(answer)   # typed from a file: show it so the output reads naturally
    return answer.strip().lower().startswith("y")


def run_tool(name, args):
    if name == "get_pending_lessons":
        return PENDING.get(args.get("student_id"), "No such student.")
    if name == "get_free_time":
        days = args.get("days")
        if not isinstance(days, int) or not 1 <= days <= 5:
            return "days must be a whole number from 1 to 5."
        return ", ".join(f"{day} {minutes} min" for day, minutes in FREE_MINUTES[:days])
    if name == "save_plan":
        if not approved(f"Save this plan: {args.get('note')!r}?"):
            return "Not saved: the user said no."
        saved_plans.append(args.get("note", ""))
        return "Saved."
    return f"Unknown tool {name!r}."


messages = [{"role": "system", "content": "You are a study planner. Use the tools to find what is left and when the "
                                          "student is free, save a short plan with save_plan, then reply with the plan."},
            {"role": "user", "content": "I am student S102. Plan my revision for the next 3 days."}]
for step in range(1, MAX_STEPS + 1):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=messages, tools=TOOLS)
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    message = reply.choices[0].message
    if not message.tool_calls:
        print(f"Step {step}: final answer: {message.content}")
        break
    messages.append({"role": "assistant", "content": message.content,
                     "tool_calls": [call.model_dump() for call in message.tool_calls]})
    for call in message.tool_calls:
        args = json.loads(call.function.arguments)
        result = run_tool(call.function.name, args)
        print(f"Step {step}: {call.function.name}({json.dumps(args)}) -> {result}")
        messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
else:
    print(f"Stopped: all {MAX_STEPS} steps used without a final answer.")
print(f"Steps used: {step} of {MAX_STEPS}. Plans saved: {saved_plans}")
