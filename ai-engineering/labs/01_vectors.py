"""Lab 01 · Vectors and cosine similarity

What it shows: describes movies as lists of numbers, then finds the most similar movie
    with the dot product, vector length and cosine similarity, printing every step.
Run it:  python3 01_vectors.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math

# Each movie is described by 3 numbers from 0 to 10: [action, romance, comedy]
movies = {
    "Chase":       [9, 1, 2],
    "Heist":       [8, 2, 3],
    "Love in Goa": [1, 9, 4],
    "Office Fun":  [2, 3, 9],
}


def dot(a, b):
    """Multiply matching numbers and add them up."""
    if len(a) != len(b):
        raise ValueError("Both vectors need the same number of values")
    return sum(x * y for x, y in zip(a, b))


def length(a):
    """How long the arrow is: the square root of (each number squared, added up)."""
    return math.sqrt(sum(x * x for x in a))


def cosine(a, b):
    """1 = same direction, 0 = unrelated, -1 = opposite."""
    if length(a) == 0 or length(b) == 0:
        return 0.0  # an all-zero vector has no direction
    return dot(a, b) / (length(a) * length(b))


def euclidean(a, b):
    """Straight-line distance between the two arrow tips (smaller = closer)."""
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


# 1. One comparison, slowly
a, b = movies["Chase"], movies["Heist"]
print("Step 1: compare Chase", a, "with Heist", b)
products = [x * y for x, y in zip(a, b)]
print("  multiply matching numbers:", products, "-> dot product =", dot(a, b))
print(f"  length of Chase = sqrt({' + '.join(str(x * x) for x in a)}) = {length(a):.3f}")
print(f"  length of Heist = sqrt({' + '.join(str(x * x) for x in b)}) = {length(b):.3f}")
print(f"  cosine = {dot(a, b)} / ({length(a):.3f} x {length(b):.3f}) = {cosine(a, b):.3f}")
print()

# 2. Compare Chase with every other movie
print("Step 2: how similar is each movie to Chase?")
for name, vec in movies.items():
    if name != "Chase":
        print(f"  {name:<12} cosine = {cosine(a, vec):.3f}   distance = {euclidean(a, vec):.3f}")
print()

# 3. Search: a viewer says "lots of action, some comedy"
query = [8, 1, 5]
print("Step 3: the viewer's taste is", query, "- rank all movies by cosine")
ranked = sorted(movies.items(), key=lambda item: cosine(query, item[1]), reverse=True)
for rank, (name, vec) in enumerate(ranked, start=1):
    print(f"  {rank}. {name:<12} {cosine(query, vec):.3f}")
print("Best match:", ranked[0][0])
print()

# 4. Why cosine ignores size: a short and a long arrow pointing the same way
short, long_ = [2, 0], [8, 0]
print("Step 4: [2, 0] and [8, 0] point the same way")
print(f"  distance = {euclidean(short, long_):.1f}  but  cosine = {cosine(short, long_):.1f}")
