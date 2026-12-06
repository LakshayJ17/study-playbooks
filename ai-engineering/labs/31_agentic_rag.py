# Lab 31 · Plain RAG versus agentic RAG
# What: Asks one hostel-fee question twice: plain RAG searches once and answers, an agent picks its own searches across two sources until it has enough.
# Run: python3 31_agentic_rag.py "your question"   (with no question it uses a sample one)
# Needs: an embedding key, EMBED_API_KEY (a free Gemini key works; see the Set up page).
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-agentic-rag
import json
import math
import os
import sys

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads the LLM_ and EMBED_ settings from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

# A service for embeddings. Groq has none, so the default is Gemini's free embedding model.
EMBED_API_KEY = os.environ.get("EMBED_API_KEY", "")
if not EMBED_API_KEY:
    sys.exit("Set EMBED_API_KEY to a free Gemini key (Groq has no embedding models). See the Set up page.")
embedder = OpenAI(base_url=os.environ.get("EMBED_BASE_URL", "https://generativelanguage.googleapis.com/v1beta/openai/"),
                  api_key=EMBED_API_KEY)
EMBED_MODEL = os.environ.get("EMBED_MODEL", "gemini-embedding-001")

HANDBOOK = {
    "fees-1": "The hostel fee is Rs 45,000 a year. It is due by 10 July.",
    "fees-2": "Late hostel fee: a fine of Rs 100 per day after the due date, up to Rs 2,000.",
    "mess-1": "The mess fee is Rs 3,500 a month, paid at the mess office.",
}
NOTICES = {
    "notice-7": "Notice 7, 1 July: this year the hostel fee due date moves to 20 July. No fine before then.",
    "notice-8": "Notice 8, 3 July: the library stays open till 11 pm during exams.",
}
calls = 0


def embed(texts):
    try:
        return [item.embedding for item in embedder.embeddings.create(model=EMBED_MODEL, input=texts).data]
    except APIError as error:
        sys.exit(f"Embedding service problem: {error.message} (see the Set up page)")


def cosine(a, b):
    return sum(x * y for x, y in zip(a, b)) / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


# each document is embedded once, up front; a search embeds only the query
VECTORS = dict(zip([*HANDBOOK, *NOTICES], embed([*HANDBOOK.values(), *NOTICES.values()])))


def search(source, query, top_k=2):
    query_vector = embed([query])[0]
    scored = sorted(((cosine(query_vector, VECTORS[doc_id]), doc_id, text) for doc_id, text in source.items()), reverse=True)
    return scored[:top_k]


def ask(messages, tools=None):
    global calls
    calls += 1
    try:
        return client.chat.completions.create(model=MODEL, messages=messages, **({"tools": tools} if tools else {}))
    except APIError as error:
        sys.exit(f"AI service problem: {error.message} (see the Set up page)")


question = " ".join(sys.argv[1:]) or "I will pay my hostel fee on 15 July. Will I pay a fine?"
print("Question:", question)

print("\n--- Plain RAG: search the handbook once, then answer ---")
found = search(HANDBOOK, question)
for score, doc_id, text in found:
    print(f"  {doc_id} score {score:.3f}")
context = "\n".join(f"[{doc_id}] {text}" for _, doc_id, text in found)
reply = ask([{"role": "system", "content": "Answer only from the sources given."},
             {"role": "user", "content": f"{context}\n\nQuestion: {question}"}])
print("Answer:", reply.choices[0].message.content)
print("Model calls:", calls)

print("\n--- Agentic RAG: the model chooses what to search, and where, until it has enough ---")
calls = 0
TOOLS = [{"type": "function", "function": {"name": name, "description": about, "parameters": {
    "type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]}}}
    for name, about in [("search_handbook", "Search the hostel handbook: fixed rules on fees, fines and the mess."),
                        ("search_notices", "Search recent notices: changes to the rules this year.")]]
SOURCES = {"search_handbook": HANDBOOK, "search_notices": NOTICES}
messages = [{"role": "system", "content": "Answer questions about college rules. Search before answering. "
             "Rewrite the question into short search words. If the results may be out of date or do not settle "
             "the question, search again or search another source. Then answer and name the ids you used."},
            {"role": "user", "content": question}]
for step in range(1, 5):   # a step budget: an agent that keeps searching costs money and time
    message = ask(messages, TOOLS).choices[0].message
    if not message.tool_calls:
        print("Answer:", message.content)
        break
    messages.append({"role": "assistant", "content": message.content,
                     "tool_calls": [call.model_dump() for call in message.tool_calls]})
    for call in message.tool_calls:
        query = json.loads(call.function.arguments).get("query", "")
        results = search(SOURCES.get(call.function.name, {}), query)
        print(f"  step {step}: {call.function.name}({query!r}) -> {[doc_id for _, doc_id, _ in results] or 'nothing'}")
        messages.append({"role": "tool", "tool_call_id": call.id,
                         "content": "\n".join(f"[{doc_id}] {text}" for _, doc_id, text in results) or "No match."})
else:
    print("Stopped: step budget used up.")
print("Model calls:", calls)
