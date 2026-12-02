"""Lab 24 · A tiny MCP-style tool server and client

What it shows: the JSON-RPC 2.0 messages MCP uses (server/discover, tools/list, tools/call),
    passed between a small college help-desk server and a client in plain Python. Then the
    client hands the server's tools to a model and runs the calls the model asks for.
Run it:  python3 24_mcp_tools.py
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import json

from llm import API_ERRORS, cost_note, create, describe, explain_error, make_client, prompt_tokens, text_of

PROTOCOL_VERSION = "2026-07-28"   # the MCP spec version these message shapes follow

# Part 1: why a shared protocol helps. 3 AI apps, 5 tools or data sources.
APPS, TOOLS_COUNT = 3, 5
print("Part 1: connecting apps to tools")
print(f"Step 1: without a standard, each app needs its own glue for each tool: {APPS} x {TOOLS_COUNT} = {APPS * TOOLS_COUNT} integrations")
print(f"Step 2: with MCP, each app speaks MCP once and each tool is one server: {APPS} + {TOOLS_COUNT} = {APPS + TOOLS_COUNT} pieces")


# ---------- The SERVER: owns the tools and the data. It only ever sees JSON text. ----------
class HelpdeskServer:
    FEES = {"S102": 12500, "S205": 0}                                   # pretend database, in rupees
    EXAMS = {"maths": "14 March, 10 am", "physics": "17 March, 10 am"}
    TOOLS = [
        {"name": "get_fee_due", "description": "Fee still due for one student, in rupees.",
         "inputSchema": {"type": "object", "properties": {"student_id": {"type": "string"}}, "required": ["student_id"]}},
        {"name": "get_exam_date", "description": "Date and time of the exam for one subject (maths or physics).",
         "inputSchema": {"type": "object", "properties": {"subject": {"type": "string"}}, "required": ["subject"]}},
    ]

    def handle(self, request_text):
        request = json.loads(request_text)
        method, params = request["method"], request.get("params", {})
        if method == "server/discover":
            result = {"resultType": "complete", "supportedVersions": [PROTOCOL_VERSION],
                      "capabilities": {"tools": {}}, "_meta": {"io.modelcontextprotocol/serverInfo": {"name": "college-helpdesk", "version": "1.0.0"}}}
        elif method == "tools/list":
            result = {"resultType": "complete", "tools": self.TOOLS}
        elif method == "tools/call":
            if params.get("name") not in {tool["name"] for tool in self.TOOLS}:
                # A PROTOCOL error: the request itself is wrong. JSON-RPC code -32602 = invalid params.
                return json.dumps({"jsonrpc": "2.0", "id": request["id"], "error": {"code": -32602, "message": f"Unknown tool: {params.get('name')}"}})
            text, failed = self.run_tool(params["name"], params.get("arguments", {}))
            # A TOOL error (failed=True) still comes back as a normal result, so the model can read it and retry.
            result = {"resultType": "complete", "content": [{"type": "text", "text": text}], "isError": failed}
        else:
            return json.dumps({"jsonrpc": "2.0", "id": request["id"], "error": {"code": -32601, "message": f"Method not found: {method}"}})
        return json.dumps({"jsonrpc": "2.0", "id": request["id"], "result": result})

    def run_tool(self, name, arguments):
        if name == "get_fee_due":
            student_id = arguments.get("student_id", "")
            if student_id not in self.FEES:
                return f"No student {student_id!r}. Ids look like S102.", True
            return f"Student {student_id} owes Rs {self.FEES[student_id]:,}.", False
        subject = str(arguments.get("subject", "")).lower()
        if subject not in self.EXAMS:
            return f"No exam found for {subject!r}. Subjects: {', '.join(self.EXAMS)}.", True
        return f"The {subject} exam is on {self.EXAMS[subject]}.", False


# ---------- The CLIENT: lives inside the AI app. Builds requests, reads responses. ----------
class Client:
    def __init__(self, server):
        self.server, self.next_id = server, 1

    def send(self, method, params=None):
        params = dict(params or {})
        params["_meta"] = {"io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,   # every request says its version
                           "io.modelcontextprotocol/clientInfo": {"name": "lab-24-client", "version": "1.0.0"}}
        request = {"jsonrpc": "2.0", "id": self.next_id, "method": method, "params": params}
        self.next_id += 1
        print(f"  client -> server: {short(request)}")
        response = json.loads(self.server.handle(json.dumps(request)))   # stdio or HTTP would carry this text
        print(f"  server -> client: {short(response)}")
        return response


def short(message):
    """Print the message without the repeated _meta block, cut to one readable line."""
    copy = json.loads(json.dumps(message))
    copy.get("params", {}).pop("_meta", None)
    text = json.dumps(copy, ensure_ascii=False)
    return text if len(text) <= 200 else text[:197] + "..."


print()
print("Part 2: the messages")
client = Client(HelpdeskServer())
print("Step 1: discover what the server supports")
client.send("server/discover")
print("Step 2: list its tools")
mcp_tools = client.send("tools/list")["result"]["tools"]
print("Step 3: call one tool by hand")
client.send("tools/call", {"name": "get_fee_due", "arguments": {"student_id": "S102"}})
print("Step 4: a tool that does not exist gives a protocol error")
client.send("tools/call", {"name": "delete_all_marks", "arguments": {}})

# Part 3: the AI app gives the server's tools to the model. Only the field name changes.
print()
print(describe())
print("Part 3: the model picks the tools, the client calls the server")
model_tools = [{"name": t["name"], "description": t["description"], "input_schema": t["inputSchema"]} for t in mcp_tools]
messages = [{"role": "user", "content": "I am student S102. How much fee do I owe, and when is my maths exam?"}]
model = make_client()
total_in = total_out = 0
for step in range(1, 6):   # a step budget, as in every agent loop
    try:
        response = create(model, max_tokens=16000, tools=model_tools, messages=messages,
                          system="You answer college help-desk questions. Use the tools for facts.")
    except API_ERRORS as e:
        explain_error(e)
    total_in += prompt_tokens(response.usage)
    total_out += response.usage.output_tokens
    messages.append({"role": "assistant", "content": response.content})
    if response.stop_reason != "tool_use":
        print(f"Step {step}: final answer (stop_reason: {response.stop_reason})")
        print("  " + text_of(response))
        break
    results = []
    for block in response.content:
        if block.type == "tool_use":
            print(f"Step {step}: the model asks for {block.name}({json.dumps(block.input)})")
            answer = client.send("tools/call", {"name": block.name, "arguments": block.input})
            if "error" in answer:
                text, failed = answer["error"]["message"], True
            else:
                text, failed = answer["result"]["content"][0]["text"], answer["result"]["isError"]
            results.append({"type": "tool_result", "tool_use_id": block.id, "content": text, "is_error": failed})
    messages.append({"role": "user", "content": results})
else:
    print("Stopped: the step budget ran out.")
print(f"Total: {total_in} input tokens, {total_out} output tokens")
print(f"  {cost_note(total_in, total_out)}")
