"""Stress test for wine: least total work to carry bottles between neighbours so every buyer (+) gets what sellers (-) offer."""
from itertools import permutations


def gen(rng):
    n = rng.randint(1, 8)
    while True:
        a = [rng.randint(-3, 3) for _ in range(n - 1)]
        a.append(-sum(a))                         # make buying and selling balance
        if abs(a[-1]) <= 3 and sum(x for x in a if x > 0) <= 7:
            break
    if rng.random() < 0.1 and n >= 2:             # extremes of the allowed range
        a = [0] * n
        i, j = rng.sample(range(n), 2)
        a[i], a[j] = 1000, -1000
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    if sum(x for x in a if x > 0) > 7:            # the big two-house case: one buyer, one seller
        i = next(p for p in range(n) if a[p] > 0)
        j = next(p for p in range(n) if a[p] < 0)
        return str(a[i] * abs(i - j))
    # every bottle goes from some seller's house to some buyer's house; try every way to pair them up
    buy = [p for p in range(n) for _ in range(max(a[p], 0))]
    sell = [p for p in range(n) for _ in range(max(-a[p], 0))]
    best = min((sum(abs(b - s) for b, s in zip(buy, perm)) for perm in permutations(sell)), default=0)
    return str(best)


def big(rng):
    n = 100000
    a = [rng.randint(-1000, 1000) for _ in range(n - 1)]
    s = sum(a)
    while abs(s) > 1000:                          # nudge values until the last house can balance
        i = rng.randrange(n - 1)
        step = max(-1000 - a[i], min(1000 - a[i], -s))
        a[i] += step
        s += step
    a.append(-s)
    return f"{n}\n{' '.join(map(str, a))}\n"
