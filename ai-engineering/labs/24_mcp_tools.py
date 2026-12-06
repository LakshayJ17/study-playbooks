# Lab 24 · An MCP server and client with the official mcp library
# What: A small helpdesk MCP server (MCPServer, two tools) and a client that starts it, lists and calls its tools, then lets the model use them.
# Needs: the mcp library (in requirements.txt; version 2 or newer, Python 3.10+). This one file is both sides: with --server it is the server.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-mcp
import asyncio
import json
import os
import sys

from dotenv import load_dotenv
from openai import APIError, OpenAI

if "--server" in sys.argv:   # ---------- the server: owns the tools and the data ----------
    from mcp.server import MCPServer

    server = MCPServer("College helpdesk", log_level="WARNING")   # quiet: only real problems go to the terminal
    FEES = {"S102": 12500}
    EXAMS = {"maths": "14 March, 10 am", "physics": "17 March, 10 am"}

    @server.tool()
    def get_fee_due(student_id: str) -> str:
        """Fee still due for one student, in rupees."""
        fee = FEES.get(student_id)
        return f"Student {student_id} owes Rs {fee:,}." if fee is not None else "No such student."

    @server.tool()
    def get_exam_date(subject: str) -> str:
        """Date of the exam for one subject (maths or physics)."""
        date = EXAMS.get(subject.lower())
        return f"The exam is on {date}." if date else "No exam for that subject."

    server.run()   # talks JSON-RPC over stdin and stdout, so it must never print
    sys.exit()

# ---------- the client: starts the server, then gives its tools to the model ----------
from mcp import Client, StdioServerParameters

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")


async def call(mcp_client, name, arguments):
    result = await mcp_client.call_tool(name, arguments)
    text = result.content[0].text if result.content else ""
    print(f"  tools/call {name}({json.dumps(arguments)}) -> {'ERROR ' if result.is_error else ''}{text}")
    return text


async def main():
    server = StdioServerParameters(command=sys.executable, args=[__file__, "--server"])
    async with Client(server) as mcp_client:   # starts the server process and does the handshake
        print("The client talks to the server")
        listed = (await mcp_client.list_tools()).tools
        for tool in listed:
            print(f"  tools/list -> {tool.name}: {tool.description}  inputs {json.dumps(tool.input_schema['properties'])}")
        await call(mcp_client, "get_fee_due", {"student_id": "S102"})
        await call(mcp_client, "delete_all_marks", {})   # not on the server: an error comes back, nothing runs

        print("\nThe model uses the server's tools (only the field names change)")
        tools = [{"type": "function", "function": {"name": t.name, "description": t.description, "parameters": t.input_schema}}
                 for t in listed]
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
                             "tool_calls": [c.model_dump() for c in message.tool_calls]})
            for c in message.tool_calls:
                text = await call(mcp_client, c.function.name, json.loads(c.function.arguments))
                messages.append({"role": "tool", "tool_call_id": c.id, "content": text})


asyncio.run(main())
