"""Lab 02 · Softmax, temperature and cross-entropy

What it shows: turns a model's raw scores into probabilities one step at a time, shows how
    temperature sharpens or flattens them, why real code subtracts the largest score first,
    and how cross-entropy loss measures a guess.
Run it:  python3 02_softmax.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math

# A model has read "The cat sat on the" and gives a raw score (a logit) to three possible next words.
words = ["mat", "sofa", "moon"]
scores = [2.0, 1.0, 0.1]


def softmax(scores, temperature=1.0):
    """Scores in, probabilities out. This is the version real code uses."""
    scaled = [s / temperature for s in scores]   # temperature: divide every score first
    biggest = max(scaled)
    # Subtracting the biggest score keeps every power small (at most e^0 = 1), so nothing overflows.
    # It does not change the answer, because the same factor cancels when we divide by the sum.
    exps = [math.exp(s - biggest) for s in scaled]
    total = sum(exps)
    return [e / total for e in exps]


def show(probs):
    return "  ".join(f"{w} {p:.3f}" for w, p in zip(words, probs))


def cross_entropy(p_right):
    """The loss for one guess: -ln(probability the model gave to the right answer)."""
    return max(0.0, -math.log(p_right))   # max() only turns -0.0 into 0.0 for printing


# 1. Softmax slowly, exactly as in the lesson
print('Step 1: softmax by hand for "The cat sat on the ..."')
exps = [math.exp(s) for s in scores]
for w, s, e in zip(words, scores, exps):
    print(f"  {w:<5} score {s}  ->  e^{s} = {e:.3f}")
total = sum(exps)
print(f"  sum of the three = {total:.3f}")
probs = [e / total for e in exps]
for w, e, p in zip(words, exps, probs):
    print(f"  {w:<5} {e:.3f} / {total:.3f} = {p:.3f}")
print(f"  check: the probabilities add up to {sum(probs):.3f}")
print()

# 2. Temperature: divide the scores by T before softmax
print("Step 2: temperature changes how sure the model sounds")
for t in [0.5, 1.0, 2.0]:
    scaled = [s / t for s in scores]
    powers = ", ".join(f"{math.exp(s):.3f}" for s in scaled)
    print(f"  T = {t}: scores / T = {[round(s, 2) for s in scaled]}  e^x = [{powers}]"
          f"  sum = {sum(math.exp(s) for s in scaled):.3f}")
    print(f"           ->  {show(softmax(scores, t))}")
print("  Small T: the top word takes almost everything. Big T: the words are closer to equal.")
print()

# 3. Why real code subtracts the largest score
big = [1000.0, 999.0, 998.1]
print("Step 3: very large scores", big)
try:
    math.exp(big[0])
except OverflowError:
    print("  math.exp(1000) -> OverflowError: the number is too big for a float")
shifted = [round(s - max(big), 2) for s in big]
print("  subtract the largest score first:", shifted)
shifted_exps = [math.exp(s) for s in shifted]
print(f"  e^x = [{', '.join(f'{e:.3f}' for e in shifted_exps)}]  sum = {sum(shifted_exps):.3f}  (all small, no overflow)")
print("  softmax of the shifted scores:", show(softmax(big)))
print("  Same answer as Step 1: softmax only cares about the gaps between scores.")
print()

# 4. Cross-entropy loss: how bad was the guess?
print("Step 4: cross-entropy loss = -ln(probability given to the right answer)")
for w, p in zip(words, probs):
    print(f"  if the right word is {w:<5} loss = -ln({p:.4f}) = {cross_entropy(p):.3f}")
print(f"  certain and right (probability 1.0):        loss = {cross_entropy(1.0):.3f}")
print(f"  confident and wrong (right word got 0.01):  loss = {cross_entropy(0.01):.3f}")
