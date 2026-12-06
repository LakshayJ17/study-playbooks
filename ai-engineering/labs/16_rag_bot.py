# Lab 16 · A small RAG bot over a handbook
# What: Turns handbook chunks into embeddings, finds the 3 closest to a question with cosine similarity, then asks the model to answer only from them, with citations.
# Run: python3 16_rag_bot.py "your question"   (with no question it uses a sample one)
# Needs: an embedding key, EMBED_API_KEY (a free Gemini key works; see the Set up page).
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-rag
import math
import os
import re
import sys
from pathlib import Path

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads the LLM_ and EMBED_ settings from a .env file, if there is one

# A free AI service for the answer. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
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

HANDBOOK = Path(__file__).parent / "data" / "handbook"
SIZE, OVERLAP, TOP_K = 60, 15, 3


def embed(texts):
    try:
        result = embedder.embeddings.create(model=EMBED_MODEL, input=texts)
    except APIError as error:
        sys.exit(f"Embedding service problem: {error.message} (see the Set up page)")
    return [item.embedding for item in result.data]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


tiny = embed(["Is there a fee refund?", "Full refund of the fee before the term starts.", "No refund after the exams begin."])
print(f"Each text becomes {len(tiny[0])} numbers. Closeness to 'Is there a fee refund?':")
print(f"  cosine = {cosine(tiny[0], tiny[1]):.3f}   Full refund of the fee before the term starts.")
print(f"  cosine = {cosine(tiny[0], tiny[2]):.3f}   No refund after the exams begin.")

chunks = []
for path in sorted(HANDBOOK.glob("*.txt")):
    words = path.read_text(encoding="utf-8").split("\n", 1)[1].split()   # line 1 only says it is fictional
    for start in range(0, max(1, len(words) - OVERLAP), SIZE - OVERLAP):
        chunks.append({"file": path.name, "words": f"{start + 1}-{min(start + SIZE, len(words))}",
                       "text": " ".join(words[start:start + SIZE])})
for chunk, vector in zip(chunks, embed([c["text"] for c in chunks])):   # one request for all chunks
    chunk["vector"] = vector
print(f"\n{len(chunks)} chunks of up to {SIZE} words from the handbook, each embedded once")

question = " ".join(sys.argv[1:]) or "What is the refund if I withdraw in July?"
question_vector = embed([question])[0]
for chunk in chunks:
    chunk["score"] = cosine(question_vector, chunk["vector"])
top = sorted(chunks, key=lambda c: c["score"], reverse=True)[:TOP_K]
print("Question:", question)
for rank, chunk in enumerate(top, start=1):
    print(f"  [{rank}] score {chunk['score']:.3f}  {chunk['file']} words {chunk['words']}")

sources = "\n".join(f'<source id="{n}">\n{c["text"]}\n</source>' for n, c in enumerate(top, start=1))
try:
    reply = client.chat.completions.create(model=MODEL, messages=[
        {"role": "system", "content": "Answer only from the sources. After each fact cite its source like [1]. "
                                      "If the sources do not say, reply that the handbook does not say."},
        {"role": "user", "content": f"{sources}\n\nQuestion: {question}"}])
except APIError as error:
    sys.exit(f"AI service problem: {error.message} (see the Set up page)")
answer = reply.choices[0].message.content or ""
print("\nAnswer:", answer)
for n in sorted({int(n) for n in re.findall(r"\[(\d+)\]", answer)}):
    print(f"  cites [{n}] ->", f"{top[n - 1]['file']} words {top[n - 1]['words']}" if 1 <= n <= TOP_K else "NOT a source")
