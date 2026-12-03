# Lab 32 · LangGraph: a refund flow that pauses for a person
# What: A small LangGraph graph with shared state, a conditional edge, a checkpoint and a pause for human approval, then a resume.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-langgraph
import os
import sys
from typing import TypedDict

from dotenv import load_dotenv
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

AUTO_LIMIT = 500   # refunds up to Rs 500 go out without a person


class RefundState(TypedDict, total=False):
    complaint: str
    amount: int
    reply: str
    decision: str


def write_reply(state: RefundState):
    try:
        reply = client.chat.completions.create(model=MODEL, messages=[
            {"role": "system", "content": "You write one short, polite reply to a food-delivery complaint."},
            {"role": "user", "content": f"{state['complaint']} Refund offered: Rs {state['amount']}."}])
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")
    return {"reply": reply.choices[0].message.content}


def choose_path(state: RefundState):
    return "auto_approve" if state["amount"] <= AUTO_LIMIT else "ask_manager"


def auto_approve(state: RefundState):
    return {"decision": "approved (small refund)"}


def ask_manager(state: RefundState):
    answer = interrupt(f"Approve a refund of Rs {state['amount']}?")   # pauses here; the state is saved
    return {"decision": "approved by manager" if answer == "yes" else "rejected by manager"}


def send(state: RefundState):
    return {}


builder = StateGraph(RefundState)
for name, node in [("write_reply", write_reply), ("auto_approve", auto_approve), ("ask_manager", ask_manager), ("send", send)]:
    builder.add_node(name, node)
builder.add_edge(START, "write_reply")
builder.add_conditional_edges("write_reply", choose_path, ["auto_approve", "ask_manager"])
builder.add_edge("auto_approve", "send")
builder.add_edge("ask_manager", "send")
builder.add_edge("send", END)
graph = builder.compile(checkpointer=InMemorySaver())

small = {"configurable": {"thread_id": "order-1101"}}
result = graph.invoke({"complaint": "My biryani came cold.", "amount": 180}, small)
print("Thread order-1101 (Rs 180):", result["decision"])

big = {"configurable": {"thread_id": "order-1102"}}
result = graph.invoke({"complaint": "The whole party order of 12 thalis never came.", "amount": 2400}, big)
print("Thread order-1102 (Rs 2400): paused ->", result["__interrupt__"][0].value)
saved = graph.get_state(big)
print("  checkpoint saved: next node =", saved.next, "| decision so far =", saved.values.get("decision"))
print("  reply drafted:", saved.values["reply"][:70])

result = graph.invoke(Command(resume="yes"), big)   # later, maybe after a restart, with the same thread_id
print("Resumed order-1102:", result["decision"])
print("Checkpoints in order-1102:", len(list(graph.get_state_history(big))))
