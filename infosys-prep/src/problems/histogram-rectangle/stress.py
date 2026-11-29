"""Stress test for histogram-rectangle: the largest rectangle inside the bars."""


def gen(rng):
    n = rng.randint(1, 9)
    kind = rng.randint(0, 4)
    if kind == 0:
        h = [rng.randint(0, 6)] * n                                  # all bars equal
    elif kind == 1:
        h = [rng.choice([0, 10**9, 10**9 - 1]) for _ in range(n)]   # extremes of the range
    elif kind == 2:
        h = sorted(rng.randint(0, 6) for _ in range(n))              # growing heights
    else:
        h = [rng.randint(0, 6) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, h))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, h = nums[0], nums[1:]
    best = 0
    for L in range(n):
        for R in range(L, n):
            best = max(best, min(h[L:R + 1]) * (R - L + 1))
    return str(best)


def big(rng):
    n = 100000
    h = [rng.randint(0, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, h))}\n"
