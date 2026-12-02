"""Lab 14 · Tool use: a calculator and a timetable

What it shows: gives the model two tools, a safe calculator and a train timetable
    lookup, then runs the tool loop by hand, printing every request, tool result
    and the tokens of every call. Free by default on a local model; add --claude to use Claude.
Run it:  python3 14_tool_use.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import ast
import operator

from llm import API_ERRORS, cost_note, create, describe, explain_error, make_client, text_of

MAX_ROUNDS = 5   # a safety limit, so a confused loop cannot run (and, on a paid API, bill) for ever

TIMETABLE = {   # a small made-up timetable: trains from Mumbai today
    "pune": "07:10 Intercity, 10:45 Express, 17:30 Superfast",
    "nashik": "06:15 Passenger, 13:20 Express",
    "surat": "08:00 Intercity, 19:40 Express",
}
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def calculate(expression):
    """Work out + - * / and brackets on numbers. Never eval(): it would run any Python at all."""
    def walk(node):
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](walk(node.left), walk(node.right))
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
            return -walk(node.operand)
        raise ValueError("only numbers, + - * / and brackets are allowed")
    if len(expression) > 100:
        raise ValueError("the expression is too long")
    value = walk(ast.parse(expression, mode="eval").body)   # parse only reads; it runs nothing
    return str(int(value)) if value == int(value) else str(round(value, 6))


def run_tool(name, args):
    """Run one tool the model asked for. Returns (text, is_error). The model's input is untrusted."""
    if name == "calculator":
        try:
            return calculate(str(args.get("expression", ""))), False
        except SyntaxError:
            return "Error: that is not a complete expression. A good input looks like 23 * 17", True
        except (ValueError, ZeroDivisionError, OverflowError) as e:
            return f"Error: {e}. A good input looks like 23 * 17", True
    if name == "train_times":
        city = str(args.get("city", "")).strip()
        if city.lower() in TIMETABLE:
            return f"Trains from Mumbai to {city.title()} today: {TIMETABLE[city.lower()]}", False
        return f"Error: no timetable for '{city}'. Known cities: Nashik, Pune, Surat.", True
    return f"Error: there is no tool called '{name}'.", True


TOOLS = [
    {"name": "calculator",
     "description": "Works out an arithmetic expression with + - * / and brackets, for example "
                    "'23 * 17'. Use it for every sum instead of working it out yourself.",
     "input_schema": {"type": "object",
                      "properties": {"expression": {"type": "string", "description": "For example 23 * 17"}},
                      "required": ["expression"]}},
    {"name": "train_times",
     "description": "Looks up today's trains from Mumbai to one city in our timetable "
                    "(Pune, Nashik or Surat). Returns departure times and train names.",
     "input_schema": {"type": "object",
                      "properties": {"city": {"type": "string", "description": "Destination city, e.g. Pune"}},
                      "required": ["city"]}},
]

print("Step 1: try the tools by hand first (no model yet)")
for name, args in (("calculator", {"expression": "23 * 17"}),
                   ("calculator", {"expression": "__import__('os').getcwd()"}),   # an attack: refused
                   ("calculator", {"expression": "5 / 0"}),
                   ("train_times", {"city": "Pune"}),
                   ("train_times", {"city": "Goa"})):
    text, is_error = run_tool(name, args)
    print(f"  {name}({args}) -> {text}" + ("   [is_error]" if is_error else ""))

client = make_client()   # free: Ollama on this laptop. With --claude: the Claude API (needs a key)


def ask(messages):
    try:
        # With --claude, create() also asks for low effort and adds the safety net (see llm.py)
        return create(client, max_tokens=16000, tools=TOOLS, messages=messages,
                      system="You help students plan trips. Use the tools for sums and train times.")
    except API_ERRORS as e:
        explain_error(e)


def bill(response, call_no):
    """Print one call's stop_reason, tokens and cost; return the tokens (in, out)."""
    # Ollama reports the start of the prompt it reused from the last call apart; add it back
    used_in = response.usage.input_tokens + (response.usage.cache_read_input_tokens or 0)
    used_out = response.usage.output_tokens
    print(f"\n  call {call_no}: stop_reason = {response.stop_reason}, {used_in} in + {used_out} out tokens")
    print(f"    {cost_note(used_in, used_out)}")
    return used_in, used_out


question = ("23 students each pay 17 rupees for a shared auto to the station. What is the total, "
            "and which trains go from Mumbai to Pune today?")
print("\nStep 2: the tool loop")
print(" ", describe())
print("  question:", question)
messages = [{"role": "user", "content": question}]
response = ask(messages)
total_in, total_out = bill(response, 1)
rounds = 0
while response.stop_reason == "tool_use" and rounds < MAX_ROUNDS:
    rounds += 1
    messages.append({"role": "assistant", "content": response.content})   # keep the model's request
    results = []
    for block in response.content:
        if block.type == "tool_use":           # there can be several: answer them all
            text, is_error = run_tool(block.name, block.input)
            print(f"    model asks {block.name}({block.input}), id {block.id}")
            print(f"    your code returns: {text}")
            result = {"type": "tool_result", "tool_use_id": block.id, "content": text}
            if is_error:
                result["is_error"] = True      # tells the model the tool failed, so it can recover
            results.append(result)
    messages.append({"role": "user", "content": results})   # all results go back in one user message
    response = ask(messages)
    used_in, used_out = bill(response, rounds + 1)
    total_in += used_in
    total_out += used_out

if response.stop_reason == "tool_use":
    print(f"\nStopped after {MAX_ROUNDS} rounds of tools without a final answer.")
else:
    print("\nStep 3: the final answer")
    print(" ", text_of(response))
print(f"\n{rounds} tool round{'' if rounds == 1 else 's'}, {rounds + 1} model calls, {total_in} tokens in + {total_out} out")
print(f"Whole question: {cost_note(total_in, total_out)}")
