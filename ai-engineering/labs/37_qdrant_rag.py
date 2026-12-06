# Lab 37 · The RAG bot on a real vector database (Qdrant)
# What: Lab 16's bot with Qdrant in place of the Python list: create a collection, upsert chunks with their file name, search by meaning, search with a filter, then answer with citations.
# Run: python3 37_qdrant_rag.py "your question"   (with no question it uses a sample one)
# Needs: an embedding key, EMBED_API_KEY (a free Gemini key works), and qdrant-client (in requirements.txt). Qdrant runs inside Python here: no server, no key.
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-vector-search
import os
import re
import sys
from pathlib import Path

from dotenv import load_dotenv
from openai import APIError, OpenAI
from qdrant_client import QdrantClient, models

load_dotenv()   # reads the LLM_, EMBED_ and QDRANT_ settings from a .env file, if there is one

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

# Qdrant: ":memory:" runs it inside this program. For Qdrant Cloud (free plan), set QDRANT_URL and QDRANT_API_KEY.
QDRANT_URL = os.environ.get("QDRANT_URL", "")
qdrant = QdrantClient(url=QDRANT_URL, api_key=os.environ.get("QDRANT_API_KEY")) if QDRANT_URL else QdrantClient(":memory:")
print("Qdrant:", QDRANT_URL or "in memory (inside this program)")

HANDBOOK = Path(__file__).parent / "data" / "handbook"
SIZE, OVERLAP, TOP_K, COLLECTION = 60, 15, 3, "handbook"


def embed(texts):
    try:
        return [item.embedding for item in embedder.embeddings.create(model=EMBED_MODEL, input=texts).data]
    except APIError as error:
        sys.exit(f"Embedding service problem: {error.message} (see the Set up page)")


# 1. Chunks, exactly as in Lab 16
chunks = []
for path in sorted(HANDBOOK.glob("*.txt")):
    words = path.read_text(encoding="utf-8").split("\n", 1)[1].split()   # line 1 only says it is fictional
    for start in range(0, max(1, len(words) - OVERLAP), SIZE - OVERLAP):
        chunks.append({"file": path.name, "words": f"{start + 1}-{min(start + SIZE, len(words))}",
                       "text": " ".join(words[start:start + SIZE])})
vectors = embed([c["text"] for c in chunks])

# 2. A collection: like a table, but every row has a vector. Size and distance are fixed when it is made.
if qdrant.collection_exists(COLLECTION):
    qdrant.delete_collection(COLLECTION)
qdrant.create_collection(COLLECTION, vectors_config=models.VectorParams(size=len(vectors[0]), distance=models.Distance.COSINE))

# 3. Upsert: insert, or replace a point with the same id. The payload is the extra data kept with each vector.
qdrant.upsert(COLLECTION, points=[models.PointStruct(id=n, vector=vector, payload=chunk)
                                  for n, (chunk, vector) in enumerate(zip(chunks, vectors))])
print(f"Stored {qdrant.count(COLLECTION).count} chunks, each with {len(vectors[0])} numbers and its file name")


def search(question, only_file=None):
    where = None
    if only_file:   # a metadata filter: only points whose payload "file" matches
        where = models.Filter(must=[models.FieldCondition(key="file", match=models.MatchValue(value=only_file))])
    return qdrant.query_points(COLLECTION, query=embed([question])[0], query_filter=where, limit=TOP_K).points


# 4. Search by meaning, then the same search inside one file only
question = " ".join(sys.argv[1:]) or "What is the refund if I withdraw in July?"
print("\nQuestion:", question)
top = search(question)
for rank, point in enumerate(top, start=1):
    print(f"  [{rank}] score {point.score:.3f}  {point.payload['file']} words {point.payload['words']}")
print("Only in exams.txt (a filter):")
for point in search(question, only_file="exams.txt"):
    print(f"  score {point.score:.3f}  {point.payload['file']} words {point.payload['words']}")

# 5. Answer from the top chunks, as in Lab 16
sources = "\n".join(f'<source id="{n}">\n{p.payload["text"]}\n</source>' for n, p in enumerate(top, start=1))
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
    print(f"  cites [{n}] ->", f"{top[n - 1].payload['file']} words {top[n - 1].payload['words']}" if 1 <= n <= len(top) else "NOT a source")
