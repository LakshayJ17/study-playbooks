"""Lab 06 · A tiny BPE tokenizer

What it shows: learns byte-pair encoding (BPE) merges from a tiny corpus, printing the
    pair counts at every step, then splits new words into tokens and token ids.
Run it:  python3 06_bpe_tokenizer.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
from collections import Counter

CORPUS = "low low low low lower lower lowest newer newer wider"
NUM_MERGES = 6


def count_pairs(splits, word_counts):
    """Count every pair of neighbouring tokens, weighted by how often the word appears."""
    pairs = Counter()
    for word, count in word_counts.items():
        tokens = splits[word]
        for a, b in zip(tokens, tokens[1:]):
            pairs[(a, b)] += count
    return pairs


def merge(tokens, pair):
    """Replace every 'a', 'b' next to each other with the single token 'ab'."""
    out, i = [], 0
    while i < len(tokens):
        if i + 1 < len(tokens) and (tokens[i], tokens[i + 1]) == pair:
            out.append(tokens[i] + tokens[i + 1])
            i += 2
        else:
            out.append(tokens[i])
            i += 1
    return out


def show(splits, word_counts):
    return "   ".join(f"{' '.join(splits[w])} (x{c})" for w, c in word_counts.items())


# Step 1: start with every word split into single characters
word_counts = Counter(CORPUS.split())          # keeps the order words first appear
splits = {w: list(w) for w in word_counts}
print("Step 1: split each word into characters")
print(" ", show(splits, word_counts))
chars = sum(len(w) * c for w, c in word_counts.items())
print(f"  {len(CORPUS.split())} words, {chars} characters (spaces not counted)")
print()

# Step 2: learn merges. Each round: count pairs, merge the most frequent one.
print(f"Step 2: learn {NUM_MERGES} merges")
merges = []
for step in range(1, NUM_MERGES + 1):
    pairs = count_pairs(splits, word_counts)
    top = pairs.most_common(4)
    # max() keeps the first pair it saw when two counts tie, so ties go to the
    # pair that appears earliest in the text. Real tokenizers also need some tie rule.
    best = max(pairs, key=pairs.get)
    merges.append(best)
    print(f"  merge {step}: top pairs " + ", ".join(f"{a}+{b}={n}" for (a, b), n in top))
    for w in splits:
        splits[w] = merge(splits[w], best)
    a, b = best
    print(f"           merge {a} + {b} -> {a + b}  ({pairs[best]} times)")
    print("          ", show(splits, word_counts))
print()

# Step 3: the vocabulary = all single characters + one new token per merge
base = sorted(set(CORPUS.replace(" ", "")))
vocab = base + [a + b for a, b in merges]
token_id = {tok: i for i, tok in enumerate(vocab)}
print(f"Step 3: vocabulary of {len(vocab)} tokens")
print("  " + "  ".join(f"{i}:{tok}" for i, tok in enumerate(vocab)))
total = sum(len(splits[w]) * c for w, c in word_counts.items())
print(f"  the corpus is now {total} tokens (it was {chars} characters)")
print()


def tokenize(word):
    """Split into characters, then replay the merges in the order they were learned."""
    tokens = list(word)
    for pair in merges:
        tokens = merge(tokens, pair)
    return tokens


# Step 4: tokenize words the tokenizer has never seen
print("Step 4: tokenize new words by replaying the merges in order")
for word in ["slower", "newest"]:
    tokens = tokenize(word)
    unknown = [t for t in tokens if t not in token_id]
    if unknown:
        print(f"  {word}: {unknown} are not in the vocabulary")
        continue
    ids = [token_id[t] for t in tokens]
    print(f"  {word} -> tokens {tokens} -> ids {ids}")
print()

# Step 5: the trade-off on one sentence
sentence = "lower newer wider"
pieces = [t for w in sentence.split() for t in tokenize(w)]
print(f"Step 5: '{sentence}'")
print(f"  as characters: {len(sentence.replace(' ', ''))} tokens")
print(f"  as words:      {len(sentence.split())} tokens (but every word needs its own id)")
print(f"  as BPE tokens: {len(pieces)} tokens {pieces}")
