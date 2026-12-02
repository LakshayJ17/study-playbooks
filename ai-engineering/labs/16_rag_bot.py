# Lab 16 · A small RAG bot over a handbook
# What: Finds the 3 handbook chunks closest to a question with cosine similarity, then asks the model to answer only from them, with citations.
# Run: python3 16_rag_bot.py "your question"   (with no question it uses a sample one)
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-rag
import math
import os
import re
import sys
from pathlib import Path

from dotenv import load_dotenv
from openai import APIError, OpenAI

load_dotenv()   # reads LLM_BASE_URL, LLM_API_KEY and LLM_MODEL from a .env file, if there is one

# A free AI service. The Set up page lists the three values for Groq, Gemini, OpenRouter and Ollama.
API_KEY = os.environ.get("LLM_API_KEY", "")
if not API_KEY:
    sys.exit("Set LLM_API_KEY to your free key (for Ollama, the word ollama). See the Set up page.")
client = OpenAI(base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"), api_key=API_KEY)
MODEL = os.environ.get("LLM_MODEL", "openai/gpt-oss-120b")

HANDBOOK = Path(__file__).parent / "data" / "handbook"
SIZE, OVERLAP, TOP_K = 60, 15, 3
STOP = set("a an the is are was were be been of to in on at for and or but by with from as it its this that "
           "there if i my me you your we our can do does did how what when which who will would should".split())


def word_counts(text):
    counts = {}
    for word in re.findall(r"[a-z0-9]+", text.lower()):
        if word not in STOP:
            counts[word] = counts.get(word, 0) + 1
    return counts


def cosine(a, b):
    dot = sum(n * b.get(word, 0) for word, n in a.items())
    length = math.sqrt(sum(n * n for n in a.values())) * math.sqrt(sum(n * n for n in b.values()))
    return dot / length if length else 0.0


tiny_question = "Is there a fee refund?"
for sentence in ["Full refund of the fee before the term starts.", "No refund after the exams begin."]:
    print(f"cosine = {cosine(word_counts(tiny_question), word_counts(sentence)):.3f}   {sentence}")

chunks = []
for path in sorted(HANDBOOK.glob("*.txt")):
    words = path.read_text(encoding="utf-8").split("\n", 1)[1].split()   # line 1 only says it is fictional
    for start in range(0, max(1, len(words) - OVERLAP), SIZE - OVERLAP):
        chunks.append({"file": path.name, "words": f"{start + 1}-{min(start + SIZE, len(words))}",
                       "text": " ".join(words[start:start + SIZE])})
print(f"\n{len(chunks)} chunks of up to {SIZE} words from the handbook")

question = " ".join(sys.argv[1:]) or "What is the refund if I withdraw in July?"
question_vector = word_counts(question)
top = sorted(chunks, key=lambda c: cosine(question_vector, word_counts(c["text"])), reverse=True)[:TOP_K]
print("Question:", question)
for rank, chunk in enumerate(top, start=1):
    print(f"  [{rank}] score {cosine(question_vector, word_counts(chunk['text'])):.3f}  {chunk['file']} words {chunk['words']}")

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
