"""Stress test for the dp template (House Robber): most money from houses with no two neighbours robbed."""


def gen(rng):
    n = rng.choice([0, 1, 1, 2, 2, 3, 4, 5, 7, 9, 11])
    r = rng.random()
    if r < 0.5:
        money = [rng.randint(0, 9) for _ in range(n)]
    elif r < 0.7:
        money = [rng.choice([0, 10**9]) for _ in range(n)]
    elif r < 0.85:
        money = [rng.randint(0, 10**9) for _ in range(n)]
    else:
        money = [rng.randint(0, 5)] * n               # all houses equal
    return f"{n}\n{' '.join(map(str, money))}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, money = t[0], t[1:1 + t[0]]
    best = 0
    for mask in range(1 << n):                        # try every set of houses
        if mask & (mask >> 1):
            continue                                  # two neighbours robbed: not allowed
        best = max(best, sum(money[i] for i in range(n) if (mask >> i) & 1))
    return str(best)


def big(rng):
    n = 100000
    return f"{n}\n{' '.join(str(rng.randint(0, 10**9)) for _ in range(n))}\n"
