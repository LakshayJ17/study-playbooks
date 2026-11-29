"""Lab 09 · A tiny language model

What it shows: one sampling step (temperature, top-k, top-p) on five candidate words,
    then a letter-by-letter bigram model that learns Indian city names and writes new ones.
Run it:  python3 09_tiny_language_model.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math
import random
from collections import Counter, defaultdict


def softmax(scores, temperature=1.0):
    exps = [math.exp(s / temperature) for s in scores]
    total = sum(exps)
    return [e / total for e in exps]


def show(words, probs):
    return "  ".join(f"{w} {p:.3f}" for w, p in zip(words, probs))


def renormalise(probs):
    total = sum(probs)
    return [p / total for p in probs]


# Part A: one step, "A cup of hot ___". These are the model's scores for 5 candidates.
words = ["tea", "coffee", "milk", "water", "soup"]
scores = [4.0, 3.0, 2.5, 1.0, 0.0]
print("Part A: next word after 'A cup of hot'")
print("  scores:", scores)
for t in [1.0, 0.5]:
    # temperature: divide every score by t, then softmax as usual
    exps = [math.exp(s / t) for s in scores]
    rounded = [round(e, 3) for e in exps]
    print(f"  temperature {t}: e^(score/{t}) =", rounded, f" sum = {sum(exps):.3f}")
    print(f"  temperature {t}:", show(words, softmax(scores, t)))
p1 = softmax(scores, 1.0)
print("  greedy always picks:", words[p1.index(max(p1))])

# top-k: keep the k most likely words (they are already sorted here), then renormalise.
k = 3
kept = renormalise(p1[:k])
print(f"  top-k = {k}: keep {words[:k]}, sum {sum(p1[:k]):.3f} ->", show(words[:k], kept))


def top_p(probs, p):
    """Keep the fewest most-likely words whose probabilities add up to at least p."""
    kept, total = 0, 0.0
    for prob in probs:
        kept += 1
        total += prob
        if total >= p:
            break
    return kept


for t in [1.0, 0.5]:
    probs = softmax(scores, t)
    n = top_p(probs, 0.9)
    print(f"  top-p = 0.9 at temperature {t}: keeps {n} words {words[:n]}")

# Pick one word with a random number r between 0 and 1: walk along the bar until you pass r.
n = top_p(p1, 0.9)
final = renormalise(p1[:n])
r = 0.7          # fixed here so you get the same answer as the lesson
running = 0.0
for w, prob in zip(words, final):
    running += prob
    print(f"  running total after {w:<6} = {running:.3f}")
    if r < running:
        print(f"  r = {r} falls inside '{w}' -> the model writes: {w}")
        break
print()

# Part B: a character-level bigram model. "^" marks the start and "$" the end of a name;
# they are special tokens, like the start and end tokens of a real LLM.
CITIES = """delhi mumbai kolkata chennai bengaluru hyderabad pune jaipur lucknow kanpur
nagpur indore bhopal patna surat agra nashik vadodara ludhiana varanasi ranchi
amritsar raipur kochi madurai mysuru jodhpur udaipur guwahati shimla dehradun
ajmer meerut gaya bikaner""".split()

counts = defaultdict(Counter)            # counts[a][b] = how often b comes right after a
for name in CITIES:
    s = "^" + name + "$"
    for a, b in zip(s, s[1:]):
        counts[a][b] += 1
print(f"Part B: trained on {len(CITIES)} city names")


def next_probs(letter, temperature=1.0):
    """P(next | letter). Temperature on probabilities: p ** (1/T), then renormalise."""
    total = sum(counts[letter].values())
    raw = {b: (c / total) ** (1 / temperature) for b, c in counts[letter].items()}
    z = sum(raw.values())
    return {b: v / z for b, v in raw.items()}


for letter in ["p", "a"]:
    c = counts[letter]
    total = sum(c.values())
    top = ", ".join(f"{b} {n}/{total} = {n / total:.3f}" for b, n in c.most_common(4))
    print(f"  after '{letter}': {top}")


def generate(temperature=None, max_len=12):
    """temperature=None means greedy: always take the most likely next letter."""
    letter, name = "^", ""
    while len(name) < max_len:
        probs = next_probs(letter, temperature or 1.0)
        if temperature is None:
            letter = max(probs, key=probs.get)
        else:
            r, running = random.random(), 0.0
            for letter, p in probs.items():
                running += p
                if r < running:
                    break
        if letter == "$":                 # the end token: stop writing
            break
        name += letter
    return name


print("  greedy:", generate(), "(the same name every time)")
for t in [0.5, 1.5]:
    random.seed(7)                        # same seed, so only the temperature differs
    print(f"  sampling at temperature {t}:", ", ".join(generate(t) for _ in range(6)))
