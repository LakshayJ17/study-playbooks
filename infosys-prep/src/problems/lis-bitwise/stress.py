"""Stress test for lis-bitwise: longest strictly increasing subsequence where every
neighbouring pair x, y passes (x & y) * 2 < (x | y)."""


def gen(rng):
    n = rng.randint(1, 10)
    hi = rng.choice([3, 8, 40, 10**9])          # small ranges make equal values and shared top bits likely
    a = [rng.randint(0, hi) for _ in range(n)]
    if rng.random() < 0.2:
        a = [rng.randint(0, hi)] * n             # all equal
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    best = 0
    for mask in range(1, 1 << n):               # every non-empty subset of positions
        pick = [a[i] for i in range(n) if mask >> i & 1]
        if all(x < y and (x & y) * 2 < (x | y) for x, y in zip(pick, pick[1:])):
            best = max(best, len(pick))
    return str(best)


def big(rng):
    n = 100000
    a = [rng.randint(0, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
