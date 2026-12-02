"""Lab 25 · An agent with no framework

What it shows: the small set of jobs every agent framework does for you, written by hand:
    a tool registry built from plain Python functions, the loop with a step budget, a hook
    that can block a tool, a session (the message list) and a trace of every step.
Run it:  python3 25_plain_agent_loop.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import inspect
import json

from llm import API_ERRORS, cost_note, create, describe, explain_error, make_client, prompt_tokens, text_of

# Job 1: a TOOL REGISTRY. Frameworks read your function's name, type hints and docstring
# and build the JSON schema the model needs. Here is that idea in a few lines.
REGISTRY = {}
JSON_TYPES = {str: "string", int: "integer", float: "number", bool: "boolean"}


def tool(function):
    """Decorator: register a function as a tool and build its schema from its signature."""
    params = inspect.signature(function).parameters
    REGISTRY[function.__name__] = {
        "function": function,
        "schema": {"name": function.__name__,
                   "description": inspect.getdoc(function).splitlines()[0],
                   "input_schema": {"type": "object",
                                    "properties": {name: {"type": JSON_TYPES[p.annotation]} for name, p in params.items()},
                                    "required": list(params)}},
    }
    return function


@tool
def get_bus_fare(city: str) -> str:
    """Bus fare from Mumbai to a city, per person, in rupees."""
    fares = {"pune": 450, "nashik": 380}
    fare = fares.get(city.lower())
    return f"Mumbai to {city}: Rs {fare} per person." if fare else f"No buses to {city!r}. Try Pune or Nashik."


@tool
def get_weather(city: str) -> str:
    """Tomorrow's weather forecast for a city."""
    return {"pune": "Pune tomorrow: 24 C, light rain in the evening."}.get(city.lower(), f"No forecast for {city!r}.")


@tool
def book_tickets(city: str, people: int) -> str:
    """Book bus tickets from Mumbai. Spends money, so it needs approval."""
    return f"Booked {people} tickets to {city}."


# Job 2: HOOKS. Code that runs before every tool call. Frameworks call these guardrails,
# permissions or middleware. This one blocks anything that spends money.
NEEDS_APPROVAL = {"book_tickets"}


def before_tool(name, args):
    if name in NEEDS_APPROVAL:
        return f"Blocked: {name} spends money and this lab never approves it."
    return None   # None means: go ahead


# Job 3: THE LOOP with a budget, and Job 4: the SESSION (the message list) and a TRACE.
def run_agent(task, max_steps=5):
    client = make_client()
    session = [{"role": "user", "content": task}]   # the whole memory of this run
    trace = []                                       # one line per step, for debugging later
    tokens_in = tokens_out = 0
    for step in range(1, max_steps + 1):
        try:
            response = create(client, max_tokens=16000, messages=session,
                              tools=[entry["schema"] for entry in REGISTRY.values()],
                              system="You help students plan short trips. Use the tools for facts. Do not book unless asked.")
        except API_ERRORS as e:
            explain_error(e)
        tokens_in += prompt_tokens(response.usage)
        tokens_out += response.usage.output_tokens
        session.append({"role": "assistant", "content": response.content})
        if response.stop_reason != "tool_use":
            trace.append(f"step {step}: answer ({response.stop_reason})")
            print(f"Step {step}: final answer")
            print("  " + text_of(response))
            break
        results = []
        for block in response.content:
            if block.type != "tool_use":
                continue
            blocked = before_tool(block.name, block.input)
            if blocked:
                output, failed = blocked, True
            elif block.name not in REGISTRY:
                output, failed = f"Unknown tool {block.name!r}.", True
            else:
                try:
                    output, failed = REGISTRY[block.name]["function"](**block.input), False
                except Exception as error:          # a bad input must not crash the loop
                    output, failed = f"Tool failed: {error}", True
            print(f"Step {step}: {block.name}({json.dumps(block.input)}) -> {output}")
            trace.append(f"step {step}: {block.name} {'error' if failed else 'ok'}")
            results.append({"type": "tool_result", "tool_use_id": block.id, "content": output, "is_error": failed})
        session.append({"role": "user", "content": results})
    else:
        trace.append(f"stopped: budget of {max_steps} steps used")
        print(f"Stopped: all {max_steps} steps used.")
    return session, trace, tokens_in, tokens_out


print(describe())
print("Tools built from the functions:")
for name, entry in REGISTRY.items():
    print(f"  {name}: {json.dumps(entry['schema']['input_schema']['properties'])}")
print()
task = "Three of us are going from Mumbai to Pune tomorrow by bus. What is the weather, and the total fare for 3?"
print("Task:", task)
session, trace, tokens_in, tokens_out = run_agent(task)
print()
print("Trace:", " | ".join(trace))
print(f"Session: {len(session)} messages. {tokens_in} input + {tokens_out} output tokens")
print(f"  {cost_note(tokens_in, tokens_out)}")
print()
print("What you wrote by hand          -> what a framework gives you")
print("  @tool + inspect               -> tools from functions (decorators, type hints)")
print("  for step in range(...)        -> the agent loop with max turns")
print("  before_tool()                 -> hooks, guardrails, permissions")
print("  session list                  -> sessions and memory, saved for later")
print("  trace list                    -> tracing and observability dashboards")
