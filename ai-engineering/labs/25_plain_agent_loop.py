# Lab 25 · An agent with no framework
# What: What agent frameworks do for you, by hand: tools built from functions, the loop with a step budget, a hook that blocks a tool, and a trace.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-agent-frameworks
import inspect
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

REGISTRY = {}
JSON_TYPES = {str: "string", int: "integer"}


def tool(function):   # builds the tool's JSON schema from the function's name, type hints and docstring
    params = inspect.signature(function).parameters
    REGISTRY[function.__name__] = (function, {"type": "function", "function": {
        "name": function.__name__, "description": function.__doc__,
        "parameters": {"type": "object", "properties": {n: {"type": JSON_TYPES[p.annotation]} for n, p in params.items()},
                       "required": list(params)}}})
    return function


@tool
def get_bus_fare(city: str) -> str:
    """Bus fare from Mumbai to a city, per person, in rupees."""
    return {"pune": "Rs 450 per person.", "nashik": "Rs 380 per person."}.get(city.lower(), "No buses there.")


@tool
def get_weather(city: str) -> str:
    """Tomorrow's weather forecast for a city."""
    return {"pune": "24 C, light rain in the evening."}.get(city.lower(), "No forecast.")


@tool
def book_tickets(city: str, people: int) -> str:
    """Book bus tickets from Mumbai. Spends money."""
    return f"Booked {people} tickets to {city}."


def before_tool(name):   # a hook: frameworks call these guardrails or permissions
    return f"Blocked: {name} spends money and needs a person's approval." if name == "book_tickets" else None


session = [{"role": "user", "content": "Three of us go from Mumbai to Pune tomorrow. Weather, and total bus fare for 3?"}]
trace = []
for step in range(1, 6):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=session, tools=[s for _, s in REGISTRY.values()])
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    message = reply.choices[0].message
    if not message.tool_calls:
        trace.append(f"step {step}: answer")
        print("Answer:", message.content)
        break
    session.append({"role": "assistant", "content": message.content,
                    "tool_calls": [call.model_dump() for call in message.tool_calls]})
    for call in message.tool_calls:
        name, args = call.function.name, json.loads(call.function.arguments)
        try:
            output = before_tool(name) or REGISTRY[name][0](**args)
        except (KeyError, TypeError) as error:   # a bad tool name or input must not crash the loop
            output = f"Tool failed: {error}"
        print(f"Step {step}: {name}({json.dumps(args)}) -> {output}")
        trace.append(f"step {step}: {name}")
        session.append({"role": "tool", "tool_call_id": call.id, "content": output})
print("Trace:", " | ".join(trace))
print(f"Session: {len(session)} messages")
