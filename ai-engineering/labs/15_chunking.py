"""Lab 15 · Chunking a document with overlap

What it shows: cuts a document into overlapping chunks of words, prints each chunk's word range,
    and shows how overlap keeps a sentence from being split between two chunks.
Run it:  python3 15_chunking.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math
from pathlib import Path

HANDBOOK = Path(__file__).parent / "data" / "handbook"


def chunk_words(words, size, overlap):
    """Cut a list of words into chunks of `size` words; neighbours share `overlap` words.

    Returns a list of (start, chunk) pairs, where start is the index of the chunk's first word.
    """
    if not 0 <= overlap < size:
        raise ValueError("overlap must be at least 0 and smaller than the chunk size")
    step = size - overlap          # how far each new chunk moves forward
    chunks, start = [], 0
    while True:
        chunks.append((start, words[start:start + size]))
        if start + size >= len(words):   # this chunk reached the end of the document
            break
        start += step
    return chunks


def show_range(start, chunk):
    """Word ranges for people: start counting at 1, include both ends."""
    return f"words {start + 1}-{start + len(chunk)}"


# Step 1: the lesson's example, a 1,000-word document cut into 200-word chunks with 50 overlap.
# Fake words w1, w2, ... are enough, because only the positions matter here.
doc = [f"w{i}" for i in range(1, 1001)]
size, overlap = 200, 50
step = size - overlap
print(f"Step 1: {len(doc)} words, chunk size {size}, overlap {overlap}")
print(f"  step = {size} - {overlap} = {step}")
print(f"  formula: ceil(({len(doc)} - {size}) / {step}) + 1 = ceil({(len(doc) - size) / step:.2f}) + 1"
      f" = {math.ceil((len(doc) - size) / step) + 1} chunks")
chunks = chunk_words(doc, size, overlap)
for n, (start, chunk) in enumerate(chunks, start=1):
    print(f"  chunk {n}: {show_range(start, chunk)} ({len(chunk)} words)")
stored = sum(len(chunk) for _, chunk in chunks)
print(f"  words stored: {stored}, which is {100 * (stored - len(doc)) / len(doc):.0f}% more than the document")
print()

# Step 2: a real file. The first line only says the handbook is fictional, so we skip it.
text = (HANDBOOK / "fees.txt").read_text(encoding="utf-8").split("\n", 1)[1]
words = text.split()           # split on spaces and new lines; punctuation stays on the word
size, overlap = 60, 15         # the same 4-to-1 ratio as Step 1, scaled down for a short file
print(f"Step 2: fees.txt has {len(words)} words; chunk size {size}, overlap {overlap}, step {size - overlap}")
chunks = chunk_words(words, size, overlap)
for n, (start, chunk) in enumerate(chunks, start=1):
    head, tail = " ".join(chunk[:6]), " ".join(chunk[-5:])
    print(f"  chunk {n}: {show_range(start, chunk):<16} {head} ... {tail}")
print()

# Step 3: what the overlap looks like: the end of chunk 1 is the start of chunk 2.
(s1, c1), (s2, c2) = chunks[0], chunks[1]
shared = c1[s2 - s1:]
print(f"Step 3: chunks 1 and 2 share {len(shared)} words (words {s2 + 1}-{s1 + len(c1)}):")
print("  " + " ".join(shared))
print()

# Step 4: why overlap matters. Find one important sentence and see which chunks hold all of it.
fact = "Withdraw after 31 July: there is no refund of the tuition fee.".split()
pos = next(i for i in range(len(words)) if words[i:i + len(fact)] == fact)
print(f"Step 4: the sentence '{' '.join(fact)}' is words {pos + 1}-{pos + len(fact)}")
for overlap in (0, 15):
    pieces = list(enumerate(chunk_words(words, size, overlap), start=1))
    whole = [n for n, (start, chunk) in pieces if start <= pos and pos + len(fact) <= start + len(chunk)]
    touched = [n for n, (start, chunk) in pieces if start < pos + len(fact) and pos < start + len(chunk)]
    if whole:
        print(f"  overlap {overlap:>2}: the whole sentence is inside chunk {whole[0]}")
    else:
        print(f"  overlap {overlap:>2}: no chunk holds the whole sentence; it is cut between chunks"
              f" {' and '.join(map(str, touched))}")
