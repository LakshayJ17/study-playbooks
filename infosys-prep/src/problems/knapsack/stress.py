"""Stress test for knapsack: best total value with total weight <= W, each item at most once."""


def gen(rng):
    n = rng.randint(1, 7)
    W = rng.choice([0, 1, rng.randint(1, 15)])
    wt = [rng.randint(1, max(1, W + 2)) for _ in range(n)]          # some items heavier than W
    if rng.random() < 0.2:
        wt = [wt[0]] * n                                              # all weights equal
    big = rng.random() < 0.2
    val = [rng.randint(0, 10**9) if big else rng.randint(0, 10) for _ in range(n)]
    return f"{n} {W}\n{' '.join(map(str, wt))}\n{' '.join(map(str, val))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, W = nums[0], nums[1]
    wt, val = nums[2:2 + n], nums[2 + n:2 + 2 * n]
    best = 0
    for mask in range(1 << n):                       # every subset of the items
        weight = sum(wt[i] for i in range(n) if mask >> i & 1)
        value = sum(val[i] for i in range(n) if mask >> i & 1)
        if weight <= W:
            best = max(best, value)
    return str(best)


def big(rng):
    n, W = 100, 100000                               # n x W = 10^7, the limit in the writeup
    wt = [rng.randint(1, 1000) for _ in range(n)]            # light items: every capacity loop is long
    val = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n} {W}\n{' '.join(map(str, wt))}\n{' '.join(map(str, val))}\n"
