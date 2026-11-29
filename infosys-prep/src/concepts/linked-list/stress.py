"""Stress test for the linked-list template: build a list from n values, reverse it, print it."""


def gen(rng):
    n = rng.choice([1, 1, 2, 3, 4, 6, 9])
    pool = [0, -1, 1, 10**9, -10**9, 2**31 - 1, -2**31]
    vals = [rng.choice([rng.randint(-9, 9), rng.choice(pool)]) for _ in range(n)]
    if rng.random() < 0.2:
        vals = [vals[0]] * n                         # all values equal
    return f"{n}\n{' '.join(map(str, vals))}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    vals = t[1:1 + t[0]]
    rev = [vals[i] for i in range(len(vals) - 1, -1, -1)]   # read the values from the back
    return ' '.join(map(str, rev))


def big(rng):
    n = 100000
    return f"{n}\n{' '.join(str(rng.randint(-10**9, 10**9)) for _ in range(n))}\n"
