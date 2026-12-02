# Lab 14 · Tool use: a calculator and a timetable
# What: Gives the model two tools and runs the tool loop by hand: the model asks, your code runs the tool and sends the result back.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-tool-use
import ast
import json
import operator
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

TIMETABLE = {"pune": "07:10 Intercity, 10:45 Express, 17:30 Superfast", "nashik": "06:15 Passenger, 13:20 Express"}
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def calculate(expression):
    def walk(node):   # never eval(): it would run any Python the model sends
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            return OPS[type(node.op)](walk(node.left), walk(node.right))
        raise ValueError("only numbers and + - * / are allowed")
    return str(walk(ast.parse(expression, mode="eval").body))


def run_tool(name, args):
    try:
        if name == "calculator":
            return calculate(args["expression"])
        if name == "train_times":
            return TIMETABLE.get(args["city"].lower(), "No timetable for that city. Known: Pune, Nashik.")
        return f"There is no tool called {name}."
    except (KeyError, SyntaxError, ValueError, ZeroDivisionError) as error:
        return f"Error: {error}. A good input looks like 23 * 17."


TOOLS = [
    {"type": "function", "function": {
        "name": "calculator", "description": "Works out + - * / sums, for example 23 * 17.",
        "parameters": {"type": "object", "properties": {"expression": {"type": "string"}}, "required": ["expression"]}}},
    {"type": "function", "function": {
        "name": "train_times", "description": "Today's trains from Mumbai to a city (Pune or Nashik).",
        "parameters": {"type": "object", "properties": {"city": {"type": "string"}}, "required": ["city"]}}},
]

print("By hand first:", run_tool("calculator", {"expression": "23 * 17"}), "|",
      run_tool("calculator", {"expression": "__import__('os').getcwd()"}))

question = "23 students each pay 17 rupees for an auto. What is the total, and which trains go from Mumbai to Pune today?"
print("Question:", question)
messages = [{"role": "system", "content": "You help students plan trips. Use the tools for sums and train times."},
            {"role": "user", "content": question}]
for round_number in range(1, 6):   # a limit, so a confused loop cannot run for ever
    try:
        reply = client.chat.completions.create(model=MODEL, messages=messages, tools=TOOLS)
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    message = reply.choices[0].message
    print(f"Call {round_number}: finish_reason = {reply.choices[0].finish_reason}")
    if not message.tool_calls:
        print("Answer:", message.content)
        break
    messages.append({"role": "assistant", "content": message.content,
                     "tool_calls": [call.model_dump() for call in message.tool_calls]})
    for call in message.tool_calls:
        args = json.loads(call.function.arguments)
        result = run_tool(call.function.name, args)
        print(f"  model asks {call.function.name}({args}) -> your code returns: {result}")
        messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
