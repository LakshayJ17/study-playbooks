"""Lab 18 · A small study-planner agent

What it shows: an agent loop with three tools and a budget of 6 steps. The model decides which
    tool to call next; your code runs it, asks you before the tool that saves something, and
    prints every step and the total cost. Free by default (a model on your laptop); add --claude
    for Claude.
Run it:  python3 18_agent.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import json
import sys

from llm import prompt_tokens, API_ERRORS, cost_note, create, describe, explain_error, make_client, text_of

MAX_STEPS = 6   # the step budget: the loop never calls the model more than this

# Pretend data. In a real app these would come from a database or a calendar.
PENDING = {"S102": [("Attention and the Transformer", 45), ("Embeddings", 40), ("RAG", 40)]}
FREE_MINUTES = [("Monday", 60), ("Tuesday", 30), ("Wednesday", 60), ("Thursday", 45), ("Friday", 0)]
saved_plans = []   # kept in memory; a real app would write a file

TOOLS = [
    {"name": "get_pending_lessons", "description": "List the lessons a student has not finished, with minutes each.",
     "input_schema": {"type": "object", "properties": {"student_id": {"type": "string"}}, "required": ["student_id"]}},
    {"name": "get_free_time", "description": "The student's free minutes for each of the next few days (1 to 5).",
     "input_schema": {"type": "object", "properties": {"days": {"type": "integer"}}, "required": ["days"]}},
    {"name": "save_plan", "description": "Save the final study plan as one short note. Needs the user's approval.",
     "input_schema": {"type": "object", "properties": {"note": {"type": "string"}}, "required": ["note"]}},
]


def approved(question):
    """Human approval for risky actions. No answer (end of input) counts as no."""
    try:
        answer = input(f"  {question} [y/n] ")
    except EOFError:
        answer = ""
    if not sys.stdin.isatty():
        print(answer)   # typed from a file or pipe: show it, so the output reads naturally
    return answer.strip().lower().startswith("y")


def run_tool(name, args):
    """Run one tool. Returns (text for the model, is_error). Each tool checks its own input."""
    if name == "get_pending_lessons":
        lessons = PENDING.get(args.get("student_id"))
        if lessons is None:
            return f"No student with id {args.get('student_id')!r}.", True
        listed = ", ".join(f"{title} ({minutes} min)" for title, minutes in lessons)
        return f"{args['student_id']} has {len(lessons)} lessons left: {listed}.", False
    if name == "get_free_time":
        days = args.get("days")
        if not isinstance(days, int) or not 1 <= days <= len(FREE_MINUTES):
            return f"days must be a whole number from 1 to {len(FREE_MINUTES)}.", True
        return "Free time: " + ", ".join(f"{d} {m} min" for d, m in FREE_MINUTES[:days]) + ".", False
    if name == "save_plan":
        if not approved(f"The model wants to save this plan: {args.get('note')!r}. Allow?"):
            return "Not saved: the user said no.", True
        saved_plans.append(args.get("note", ""))
        return f"Saved plan: {args.get('note')}", False
    return f"Unknown tool {name!r}.", True


SYSTEM = ("You are a study planner for a student. Use the tools to find what is left to study and when the "
          "student is free, save a short day-by-day plan with save_plan, then reply with the plan.")
task = "I am student S102. Plan my revision for the next 3 days."
messages = [{"role": "user", "content": task}]
client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)
total_in = total_out = calls = 0
print(describe())
print("Task:", task)

for step in range(1, MAX_STEPS + 1):
    try:
        # Every step re-sends the whole conversation (system prompt, tools, all messages so far).
        response = create(
            client,
            max_tokens=16000,      # a ceiling, not a target: a paid API bills only the tokens produced
            system=SYSTEM,
            tools=TOOLS,           # no tool_choice: the model decides (auto), the prompt asks for the tools
            messages=messages,
        )
    except API_ERRORS as e:
        explain_error(e)
    calls += 1
    total_in += prompt_tokens(response.usage)
    total_out += response.usage.output_tokens
    messages.append({"role": "assistant", "content": response.content})   # keep the model's turn as it is

    if response.stop_reason != "tool_use":   # end_turn (or refusal, max_tokens): the loop is over
        answer = text_of(response)
        print(f"Step {step}: final answer (stop_reason: {response.stop_reason})")
        print("  " + answer)
        break

    results = []   # all tool results go back together in ONE user message
    for block in response.content:
        if block.type == "tool_use":
            print(f"Step {step}: the model calls {block.name}({json.dumps(block.input)})")
            output, is_error = run_tool(block.name, block.input)
            print(f"  result: {output}")
            results.append({"type": "tool_result", "tool_use_id": block.id, "content": output, "is_error": is_error})
    messages.append({"role": "user", "content": results})
else:
    print(f"Stopped: all {MAX_STEPS} steps used without a final answer. Tell the user what was done so far.")

print()
print(f"Steps used: {calls} of {MAX_STEPS}. The conversation now has {len(messages)} messages.")
print(f"Total: {calls} model calls, {total_in} input tokens, {total_out} output tokens")
print(f"  {cost_note(total_in, total_out)}")
print(f"Plans saved: {saved_plans}")
