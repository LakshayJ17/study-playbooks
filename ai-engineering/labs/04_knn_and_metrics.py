"""Lab 04 · k-nearest neighbours and metrics

What it shows: classifies a new fruit by a vote of its 3 nearest neighbours, then builds a
    confusion matrix for a spam filter and computes accuracy, precision, recall and F1.
Run it:  python3 04_knn_and_metrics.py
Needs:   only Python 3.10 or newer (nothing to install)
"""
import math

# Training data: (size in cm, sweetness from 1 to 10) -> label. These are the "features" and "labels".
fruits = [
    ((4, 1), "lemon"), ((5, 2), "lemon"), ((5, 3), "lemon"), ((6, 3), "lemon"),
    ((7, 5), "orange"), ((7, 6), "orange"), ((8, 7), "orange"), ((9, 7), "orange"),
]
new_fruit = (6, 5)


def distance(a, b):
    """Straight-line distance between two points (the same rule as in the vectors lesson)."""
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def knn_predict(point, k):
    """Find the k closest training fruits and return the most common label among them."""
    nearest = sorted(fruits, key=lambda item: distance(point, item[0]))[:k]
    votes = {}
    for _, label in nearest:
        votes[label] = votes.get(label, 0) + 1
    return max(votes, key=votes.get), votes


# 1. Distance from the new fruit to every training fruit
print("Step 1: distance from the new fruit", new_fruit, "to each training fruit")
ranked = sorted(fruits, key=lambda item: distance(new_fruit, item[0]))
nx, ny = new_fruit
for (x, y), label in ranked:
    sq = (nx - x) ** 2 + (ny - y) ** 2
    print(f"  ({x}, {y}) {label:<6}  ({nx}-{x})^2 + ({ny}-{y})^2 = {(nx - x) ** 2} + {(ny - y) ** 2} = {sq:<2}"
          f"  distance = sqrt({sq}) = {distance(new_fruit, (x, y)):.3f}")
print()

# 2. Vote among the 3 nearest
label, votes = knn_predict(new_fruit, 3)
print("Step 2: the 3 nearest vote:", votes, "->", label)
print()

# 3. The choice of k
print("Step 3: the same fruit with different k")
for k in [1, 3, 5]:
    label, votes = knn_predict(new_fruit, k)
    print(f"  k = {k}: votes {votes} -> {label}")
print()

# 4. Metrics for a spam filter tested on 100 emails it never saw in training
# 12 emails really are spam. The filter caught 8 of them and missed 4.
# 88 are normal. The filter wrongly flagged 2 of them as spam.
actual = ["spam"] * 12 + ["normal"] * 88
predicted = ["spam"] * 8 + ["normal"] * 4 + ["spam"] * 2 + ["normal"] * 86


def confusion(actual, predicted):
    tp = fp = fn = tn = 0
    for a, p in zip(actual, predicted):
        if a == "spam" and p == "spam":
            tp += 1   # true positive: caught spam
        elif a == "normal" and p == "spam":
            fp += 1   # false positive: a good email sent to the spam folder
        elif a == "spam" and p == "normal":
            fn += 1   # false negative: spam that got through
        else:
            tn += 1   # true negative: normal email left alone
    return tp, fp, fn, tn


def report(name, tp, fp, fn, tn):
    accuracy = (tp + tn) / (tp + fp + fn + tn)
    precision = tp / (tp + fp) if tp + fp else 0.0   # no spam predictions -> report 0
    recall = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0
    print(f"  {name}: TP {tp}, FP {fp}, FN {fn}, TN {tn}")
    print(f"    accuracy  = ({tp} + {tn}) / {tp + fp + fn + tn} = {accuracy:.1%}")
    if tp + fp:
        print(f"    precision = {tp} / ({tp} + {fp}) = {precision:.1%}")
    else:
        print("    precision = 0 / 0: not defined (it never says spam), counted as 0")
    print(f"    recall    = {tp} / ({tp} + {fn}) = {recall:.1%}")
    print(f"    F1        = 2 x P x R / (P + R) = {f1:.1%}")


print("Step 4: count the confusion matrix, then the metrics")
report("our filter", *confusion(actual, predicted))
print()

# 5. The imbalance trap: a "filter" that never says spam
lazy = ["normal"] * 100
print('Step 5: a lazy model that always answers "normal"')
report("always normal", *confusion(actual, lazy))
print("  High accuracy, yet it never catches a single spam email.")
