# Lab 07 · Word vectors from co-occurrence counts
# What: Builds a vector for each word by counting the context words in the same sentence, then ranks neighbours by cosine similarity (tea lands next to coffee).
# Stuck? Setup: https://study-playbooks.vercel.app/ai/#setup · Lesson: https://study-playbooks.vercel.app/ai/#lesson-embeddings
import math

SENTENCES = [
    "i drink hot tea in the morning",
    "a cup of hot tea with milk",
    "we drink tea after the cricket match",
    "i drink hot coffee at work",
    "a cup of coffee with milk",
    "we play cricket with a bat and ball",
    "the cricket team won the match",
    "we play football with a ball",
    "the football team lost the match",
    "our team will play football today",
]
WORDS = ["tea", "coffee", "cricket", "football"]       # the words we want vectors for
# To keep the vectors short we only count these 8 context words.
CONTEXT = ["drink", "hot", "cup", "milk", "play", "ball", "team", "match"]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    la = math.sqrt(sum(x * x for x in a))
    lb = math.sqrt(sum(x * x for x in b))
    return 0.0 if la == 0 or lb == 0 else dot / (la * lb)


# Step 1: one-hot vectors. Each word gets a 1 in its own position and 0 elsewhere.
print("Step 1: one-hot vectors know nothing about meaning")
one_hot = {w: [1 if i == j else 0 for j in range(len(WORDS))] for i, w in enumerate(WORDS)}
for w in WORDS:
    print(f"  {w:<9} {one_hot[w]}")
print(f"  cosine(tea, coffee)  = {cosine(one_hot['tea'], one_hot['coffee']):.1f}")
print(f"  cosine(tea, cricket) = {cosine(one_hot['tea'], one_hot['cricket']):.1f}   (all pairs: 0)")
print()

# Step 2: count, for each word, how many sentences it shares with each context word.
# "You shall know a word by the company it keeps": the counts are the company.
print("Step 2: co-occurrence counts (same sentence)")
vectors = {w: [0] * len(CONTEXT) for w in WORDS}
for sentence in SENTENCES:
    words_here = sentence.split()
    for w in WORDS:
        if w in words_here:
            for j, c in enumerate(CONTEXT):
                if c in words_here:
                    vectors[w][j] += 1
print("  " + " " * 10 + " ".join(f"{c:>5}" for c in CONTEXT))
for w in WORDS:
    print(f"  {w:<10}" + " ".join(f"{n:>5}" for n in vectors[w]))
print()

# Step 3: cosine between tea and coffee, slowly
tea, coffee = vectors["tea"], vectors["coffee"]
products = [x * y for x, y in zip(tea, coffee)]
dot = sum(products)
print("Step 3: tea", tea, "versus coffee", coffee)
print("  products:", products, "-> dot =", dot)
for name, v in [("tea", tea), ("coffee", coffee)]:
    squares = " + ".join(str(x * x) for x in v)
    print(f"  length of {name:<6} = sqrt({squares}) = {math.sqrt(sum(x * x for x in v)):.3f}")
print(f"  cosine(tea, coffee) = {cosine(tea, coffee):.3f}")
print()

# Step 4: nearest neighbours for every word
print("Step 4: nearest neighbours by cosine")
for w in WORDS:
    others = [(cosine(vectors[w], vectors[o]), o) for o in WORDS if o != w]
    others.sort(reverse=True)
    print(f"  {w:<9} -> " + ", ".join(f"{o} {s:.3f}" for s, o in others))
print()
print("tea is nearest to coffee, cricket is nearest to football.")
print("No one told the program what tea is; it only counted neighbours.")
