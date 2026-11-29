"""Stress test for gift-boxes: cut a row into exactly k consecutive non-empty boxes, maximise the sum of distinct types."""
from itertools import combinations


def gen(rng):
    n = rng.randint(1, 8)
    k = rng.randint(1, n + 1)                  # k = n + 1 is the impossible case
    pool = rng.choice([[1], [1, 2], [1, 2, 3], [5, 6, 7, 8, 9], [1, 10**9]])
    gifts = [rng.choice(pool) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, gifts))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, gifts = nums[0], nums[1], nums[2:]
    if k > n:
        return '-1'
    best = -1
    # choose k - 1 of the n - 1 gaps as cut positions (a cut at c means a box ends before gift c)
    for cuts in combinations(range(1, n), k - 1):
        edges = [0] + list(cuts) + [n]
        total = sum(len(set(gifts[edges[t]:edges[t + 1]])) for t in range(k))
        best = max(best, total)
    return str(best)


def big(rng):
    n, k = 2000, 5                             # the size the page says this DP is meant for
    gifts = [rng.randint(1, 300) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, gifts))}\n"
