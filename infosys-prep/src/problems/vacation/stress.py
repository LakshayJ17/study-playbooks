"""Stress test for vacation: the longest run of days with at most k distinct obligation days inside (those get cancelled)."""


def gen(rng):
    n = rng.randint(1, 15)
    m = rng.randint(1, 8)
    if rng.random() < 0.2:
        days = [rng.choice([1, n])] * m               # repeats, and the two end days
    else:
        days = [rng.randint(1, n) for _ in range(m)]
    k = rng.randint(0, m + 1)
    return f"{n} {m} {k}\n{' '.join(map(str, days))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, m, k = nums[0], nums[1], nums[2]
    busy = set(nums[3:3 + m])
    best = 0
    for l in range(1, n + 1):                         # every run of days l .. r
        for r in range(l, n + 1):
            if sum(1 for d in busy if l <= d <= r) <= k:
                best = max(best, r - l + 1)
    return str(best)


def big(rng):
    n = 10**6
    m = 10**6
    days = [rng.randint(1, n) for _ in range(m)]
    k = 1000
    return f"{n} {m} {k}\n{' '.join(map(str, days))}\n"
