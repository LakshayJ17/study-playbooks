"""Lab 08 · Attention by hand

What it shows: works through attention for one token ("bank" in "the river bank") with
    2-number vectors, then shows the causal mask and the n x n cost.
Run it:  python3 08_attention.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math

TOKENS = ["the", "river", "bank"]
# In a real model, q, k and v come from multiplying each token's embedding by three
# learned matrices. Here we write them down directly so the arithmetic stays small.
KEYS = [[0, 1], [2, 1], [1, 1]]       # what each token offers to be matched on
# Values use two made-up meanings: [water, money]. "the" carries neither.
# "bank" alone is [1, 1]: it could be a river bank or a money bank.
VALUES = [[0, 0], [1, 0], [1, 1]]
QUERY = [2, 1]                        # what "bank" is looking for


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def softmax(scores):
    exps = [math.exp(s) for s in scores]
    total = sum(exps)
    return exps, total, [e / total for e in exps]


def attend(query, keys, values, show=True):
    """Scores -> divide by sqrt(d) -> softmax -> weighted sum of the values."""
    d = len(query)
    scores = [dot(query, k) for k in keys]
    scaled = [s / math.sqrt(d) for s in scores]
    exps, total, weights = softmax(scaled)
    output = [sum(w * v[j] for w, v in zip(weights, values)) for j in range(len(values[0]))]
    if show:
        print("Step 1: score = query . key for every token")
        for tok, k, s in zip(TOKENS, keys, scores):
            print(f"  {tok:<6} {query} . {k} = {query[0]}x{k[0]} + {query[1]}x{k[1]} = {s}")
        print(f"Step 2: divide by sqrt(d) = sqrt({d}) = {math.sqrt(d):.3f}")
        print("  scaled:", [round(x, 3) for x in scaled])
        print("Step 3: softmax turns the scaled scores into weights that add up to 1")
        print("  e^scaled:", [round(x, 3) for x in exps], f" sum = {total:.3f}")
        for tok, w in zip(TOKENS, weights):
            print(f"  weight on {tok:<6} = {w:.3f}")
        print("Step 4: output = weighted sum of the value vectors")
        for tok, w, v in zip(TOKENS, weights, values):
            print(f"  {w:.3f} x {v} = {[round(w * x, 3) for x in v]}")
        print(f"  new vector for 'bank' = {[round(x, 3) for x in output]}")
    return weights, output


weights, out = attend(QUERY, KEYS, VALUES)
print("  'bank' started as [1, 1]; after attention it leans towards water.")
print()

# The same word in another sentence: swap "river" for "savings" (a money word).
values2 = [[0, 0], [0, 1], [1, 1]]
_, out2 = attend(QUERY, KEYS, values2, show=False)
print("Step 5: 'the savings bank' (same keys, savings has value [0, 1])")
print(f"  new vector for 'bank' = {[round(x, 3) for x in out2]}  -> now it leans towards money")
print()

# Causal mask: while generating, token i may only look at tokens 0..i.
print("Step 6: causal mask (rows look at columns; 'x' = hidden)")
print("  " + " " * 7 + "".join(f"{t:>7}" for t in TOKENS))
for i, row_tok in enumerate(TOKENS):
    cells = "".join(f"{'see' if j <= i else 'x':>7}" for j in range(len(TOKENS)))
    print(f"  {row_tok:<7}{cells}")
print("  A hidden score is set to minus infinity, so its softmax weight becomes 0.")
print()

# Cost: every token is compared with every token, so the work grows with n squared.
print("Step 7: how many query-key pairs?")
for n in [3, 1_000, 10_000, 100_000]:
    print(f"  {n:>7,} tokens -> {n * n:>14,} pairs")
