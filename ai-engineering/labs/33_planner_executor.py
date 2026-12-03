# Lab 33 · Planner, researcher and executor
# What: A planner writes steps, a researcher picks tools to gather facts, an executor writes the result; one state object, a step budget and a trimmed context.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-planner-executor
import json
import os
import sys
from dataclasses import dataclass, field

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

LONG_TERM_MEMORY = "User: Asha, a student. Vegetarian. Prefers trains to buses."   # loaded from a store in real apps
CONTEXT_LIMIT = 100   # characters of facts we send; tiny on purpose so trimming shows
FARES = {"pune": "Train Mumbai-Pune: Rs 120 per person each way, 07:10 and 10:45."}
WEATHER = {"pune": "Pune tomorrow: 24 C, light rain after 5 pm."}
TOOLS = [{"type": "function", "function": {"name": name, "description": about, "parameters": {
    "type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}}
    for name, about in [("train_fare", "Train times and fare from Mumbai to a city."),
                        ("weather", "Tomorrow's weather in a city.")]]
PLAN_SCHEMA = {"type": "object", "properties": {"steps": {"type": "array", "items": {"type": "object", "properties": {
    "role": {"enum": ["researcher", "executor"]}, "task": {"type": "string"}}}}}}


@dataclass
class AgentState:
    goal: str
    plan: list = field(default_factory=list)
    facts: list = field(default_factory=list)
    steps_used: int = 0
    budget: int = 6
    answer: str = ""


def ask(state, messages, **options):
    if state.steps_used >= state.budget:
        raise RuntimeError("step budget used up")
    state.steps_used += 1
    try:
        return client.chat.completions.create(model=MODEL, messages=messages, **options).choices[0].message
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")


def context(state):
    facts = state.facts
    if sum(len(fact) for fact in facts) > CONTEXT_LIMIT:   # newest fact in full; older ones keep 3 words and the numbers
        facts = [" ".join(word for place, word in enumerate(fact.split()) if place < 3 or any(ch.isdigit() for ch in word))
                 for fact in facts[:-1]] + facts[-1:]
    return f"Goal: {state.goal}\nAbout the user: {LONG_TERM_MEMORY}\nFacts so far:\n" + "\n".join(facts)


def planner(state):
    message = ask(state, [{"role": "system", "content": "Split the goal into 2 to 4 steps. Reply in JSON matching "
                           f"this schema: {json.dumps(PLAN_SCHEMA)}"}, {"role": "user", "content": state.goal}],
                  response_format={"type": "json_object"})
    steps = json.loads(message.content).get("steps", [])
    state.plan = [step for step in steps if step.get("role") in ("researcher", "executor")]
    if not state.plan or state.plan[-1]["role"] != "executor":
        state.plan.append({"role": "executor", "task": "Write the final answer for the goal."})


def researcher(state, task):
    messages = [{"role": "system", "content": "You gather facts with the tools. Call only what the task needs."},
                {"role": "user", "content": f"{context(state)}\n\nTask: {task}"}]
    while True:   # decide -> act -> observe, until the model stops asking for tools
        message = ask(state, messages, tools=TOOLS)
        if not message.tool_calls:
            return
        messages.append({"role": "assistant", "content": message.content,
                         "tool_calls": [call.model_dump() for call in message.tool_calls]})
        for call in message.tool_calls:
            city = json.loads(call.function.arguments).get("city", "").lower()
            result = (FARES if call.function.name == "train_fare" else WEATHER).get(city, "No data for that city.")
            state.facts.append(result)
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})


def executor(state, task):
    message = ask(state, [{"role": "system", "content": "Do the task using only the facts given. Show any sums."},
                          {"role": "user", "content": f"{context(state)}\n\nTask: {task}"}])
    state.answer = message.content


state = AgentState(goal="Plan a one-day trip from Mumbai to Pune tomorrow for 4 friends. Total budget Rs 3,000.")
print("Goal:", state.goal)
try:
    planner(state)
    print(f"State after planning: steps used={state.steps_used}/{state.budget}")
    print("Plan:", " -> ".join(f"{step['role']}: {step['task']}" for step in state.plan))
    for number, step in enumerate(state.plan, start=1):
        (researcher if step["role"] == "researcher" else executor)(state, step["task"])
        print(f"State after step {number} ({step['role']}): facts={len(state.facts)}, "
              f"steps used={state.steps_used}/{state.budget}, context={len(context(state))} chars")
except RuntimeError as error:
    print("Stopped:", error)
print("Context sent last:\n" + context(state))
print("Answer:", state.answer or "(none)")
