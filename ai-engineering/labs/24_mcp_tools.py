# Lab 24 · A tiny MCP-style tool server and client
# What: The JSON-RPC 2.0 messages MCP uses (tools/list, tools/call) between a small server and a client, then the model uses the server's tools.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-mcp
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

class HelpdeskServer:   # owns the tools and the data; it only ever sees JSON text
    FEES = {"S102": 12500}
    EXAMS = {"maths": "14 March, 10 am", "physics": "17 March, 10 am"}
    TOOLS = [
        {"name": "get_fee_due", "description": "Fee still due for one student, in rupees.",
         "inputSchema": {"type": "object", "properties": {"student_id": {"type": "string"}}, "required": ["student_id"]}},
        {"name": "get_exam_date", "description": "Date of the exam for one subject (maths or physics).",
         "inputSchema": {"type": "object", "properties": {"subject": {"type": "string"}}, "required": ["subject"]}},
    ]

    def handle(self, request_text):
        request = json.loads(request_text)
        if request["method"] == "tools/list":
            result = {"tools": self.TOOLS}
        elif request["method"] == "tools/call" and request["params"]["name"] in {t["name"] for t in self.TOOLS}:
            text = self.run(request["params"]["name"], request["params"].get("arguments", {}))
            result = {"content": [{"type": "text", "text": text}], "isError": text.startswith("No ")}
        else:   # -32602 = invalid params: the request itself is wrong
            return json.dumps({"jsonrpc": "2.0", "id": request["id"], "error": {"code": -32602, "message": "Unknown tool"}})
        return json.dumps({"jsonrpc": "2.0", "id": request["id"], "result": result})

    def run(self, name, args):
        if name == "get_fee_due":
            fee = self.FEES.get(args.get("student_id"))
            return f"Student {args.get('student_id')} owes Rs {fee:,}." if fee is not None else "No such student."
        date = self.EXAMS.get(str(args.get("subject", "")).lower())
        return f"The exam is on {date}." if date else "No exam for that subject."


server, next_id = HelpdeskServer(), 0


def send(method, params=None):
    global next_id
    next_id += 1
    request = json.dumps({"jsonrpc": "2.0", "id": next_id, "method": method, "params": params or {}})
    response = server.handle(request)   # stdio or HTTP would carry this text
    print(f"  client -> server: {request}\n  server -> client: {response[:150]}")
    return json.loads(response)


print("The messages")
mcp_tools = send("tools/list")["result"]["tools"]
send("tools/call", {"name": "get_fee_due", "arguments": {"student_id": "S102"}})
send("tools/call", {"name": "delete_all_marks", "arguments": {}})

print("\nThe model uses the server's tools (only the field names change)")
tools = [{"type": "function", "function": {"name": t["name"], "description": t["description"], "parameters": t["inputSchema"]}}
         for t in mcp_tools]
messages = [{"role": "user", "content": "I am student S102. How much fee do I owe, and when is my maths exam?"}]
for step in range(1, 6):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=messages, tools=tools)
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    message = reply.choices[0].message
    if not message.tool_calls:
        print("Answer:", message.content)
        break
    messages.append({"role": "assistant", "content": message.content,
                     "tool_calls": [call.model_dump() for call in message.tool_calls]})
    for call in message.tool_calls:
        answer = send("tools/call", {"name": call.function.name, "arguments": json.loads(call.function.arguments)})
        text = answer["result"]["content"][0]["text"] if "result" in answer else answer["error"]["message"]
        messages.append({"role": "tool", "tool_call_id": call.id, "content": text})
