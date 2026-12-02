"""Lab 16 · A small RAG bot over a handbook

What it shows: chunks the fictional Sunrise Institute handbook, scores every chunk against a
    question with word-count vectors and cosine similarity, puts the top 3 into the prompt as
    numbered sources and asks the model for an answer with citations, then prints the cost.
    Free by default (a model on your laptop); add --claude for Claude.
Run it:  python3 16_rag_bot.py "your question"   (with no question it uses a sample one)
Needs:   a free AI model: a free Groq or Gemini key (Colab or laptop) or Ollama (laptop). See the Set up page
"""
import math
import re
import sys
from pathlib import Path

from llm import prompt_tokens, API_ERRORS, cost_note, create, describe, explain_error, make_client, text_of

HANDBOOK = Path(__file__).parent / "data" / "handbook"
SIZE, OVERLAP, TOP_K = 60, 15, 3

# Very common words that appear everywhere and say little about the topic.
STOP = set("""a an the is are was were be been of to in on at for and or but by with from as it its
this that there if i my me you your we our can do does did how what when which who will would should""".split())


def content_words(text):
    """Lower-case words and numbers, without the stop words."""
    return [w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP]


def word_counts(text):
    """A bag-of-words vector: {word: how many times it appears}."""
    counts = {}
    for w in content_words(text):
        counts[w] = counts.get(w, 0) + 1
    return counts


def cosine(a, b):
    """Cosine similarity of two word-count vectors (missing words count as 0)."""
    dot = sum(n * b.get(w, 0) for w, n in a.items())
    len_a = math.sqrt(sum(n * n for n in a.values()))
    len_b = math.sqrt(sum(n * n for n in b.values()))
    return 0.0 if len_a == 0 or len_b == 0 else dot / (len_a * len_b)


def chunk_words(words, size, overlap):
    """Same chunker as lab 15: (start, chunk) pairs, neighbours share `overlap` words."""
    chunks, start = [], 0
    while True:
        chunks.append((start, words[start:start + size]))
        if start + size >= len(words):
            break
        start += size - overlap
    return chunks


print(describe())   # which model Step 5 will ask: free on this laptop, or Claude with --claude
print()

# Step 1: the lesson's tiny example, so you can check the scores by hand.
tiny = ["Full refund of the fee before the term starts.", "No refund after the exams begin.",
        "The hostel fee includes mess, laundry and wifi.", "Library books are lent for two weeks."]
tiny_q = "Is there a fee refund?"
print(f"Step 1: tiny example. Question words: {content_words(tiny_q)}")
for n, sentence in enumerate(tiny, start=1):
    print(f"  chunk {n}: cosine = {cosine(word_counts(tiny_q), word_counts(sentence)):.3f}   {sentence}")
print()

# Step 2: load every handbook file (skipping its first line, which says it is fictional) and chunk it.
chunks = []   # each chunk: {"file", "words" (a range for people), "text"}
for path in sorted(HANDBOOK.glob("*.txt")):
    words = path.read_text(encoding="utf-8").split("\n", 1)[1].split()
    for start, piece in chunk_words(words, SIZE, OVERLAP):
        chunks.append({"file": path.name, "words": f"{start + 1}-{start + len(piece)}", "text": " ".join(piece)})
print(f"Step 2: {len(chunks)} chunks of up to {SIZE} words (overlap {OVERLAP}) from the handbook")
print()

# Step 3: retrieval. Score every chunk against the question and keep the best TOP_K.
question = " ".join(a for a in sys.argv[1:] if a != "--claude") or "What is the refund if I withdraw in July?"
q_vec = word_counts(question)
print(f"Step 3: question: {question}")
print(f"  question words: {content_words(question)}")
for c in chunks:
    c["score"] = cosine(q_vec, word_counts(c["text"]))
top = sorted(chunks, key=lambda c: c["score"], reverse=True)[:TOP_K]
for rank, c in enumerate(top, start=1):
    print(f"  {rank}. score {c['score']:.3f}  {c['file']} words {c['words']}: {c['text'][:60]}...")
print()

# Step 4: build the prompt. The rules go in the system prompt; the user message holds the numbered sources first, then the question.
system = ("You answer questions about the Sunrise Institute of Technology student handbook. "
          "Answer only from the sources. After each fact, cite its source like [1]. "
          "If the sources do not say, reply that the handbook does not say, and do not guess.")
sources = "\n".join(f'<source id="{i}" file="{c["file"]}">\n{c["text"]}\n</source>'
                    for i, c in enumerate(top, start=1))
prompt = f"{sources}\n\nQuestion: {question}"
print(f"Step 4: the prompt has {len(top)} sources and {len(prompt.split())} words. It starts:")
print("  " + prompt[:70].replace("\n", " ") + " ...")
print()

# Step 5: ask the model. Free: Ollama on this laptop. With --claude: the Claude API (needs a key).
# The prompt is small (3 chunks of 60 words), so it fits easily in a local model's context window.
client = make_client()
print("Step 5: the model's answer")
try:
    response = create(
        client,
        max_tokens=16000,      # a ceiling, not a target: a paid API bills only the tokens produced
        system=system,
        messages=[{"role": "user", "content": prompt}],
    )
except API_ERRORS as e:
    explain_error(e)

answer = text_of(response)   # join the text blocks; never read content[0].text
print("  " + answer)
print(f"  stop_reason: {response.stop_reason}")

# Check the citations: every [n] must be one of the sources we actually sent.
cited = sorted({int(n) for n in re.findall(r"\[(\d+)\]", answer)})
for n in cited:
    ok = 1 <= n <= len(top)
    where = f"{top[n - 1]['file']} words {top[n - 1]['words']}" if ok else "NOT one of the sources"
    print(f"  cites [{n}] -> {where}")
if not cited:
    print("  no citations found: treat this answer with care")

usage = response.usage
print(f"Tokens: {prompt_tokens(usage)} in, {usage.output_tokens} out")
print(f"  {cost_note(prompt_tokens(usage), usage.output_tokens)}")
