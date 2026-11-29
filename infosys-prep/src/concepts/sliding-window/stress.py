"""Stress test for the sliding-window template: n positive numbers and a limit S; print the
length of the longest block of consecutive numbers with sum at most S (0 if none)."""


def gen(rng):
    n = rng.randint(1, 9)
    kind = rng.randint(1, 4)
    if kind == 1:                                   # all equal
        a = [rng.randint(1, 5)] * n
    elif kind == 2:                                 # extremes of the range
        a = [rng.choice([1, 10**9]) for _ in range(n)]
    else:
        a = [rng.randint(1, 9) for _ in range(n)]
    total = sum(a)
    S = rng.choice([1, max(a), min(a) - 1 or 1, total, total + 1, rng.randint(1, total)])
    return f"{n} {S}\n{' '.join(map(str, a))}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, S, a = t[0], t[1], t[2:]
    best = 0
    for i in range(n):                              # try every block a[i..j]
        for j in range(i, n):
            if sum(a[i:j + 1]) <= S:
                best = max(best, j - i + 1)
    return str(best)


def big(rng):
    n = 100000
    a = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n} {rng.randint(10**12, 10**13)}\n{' '.join(map(str, a))}\n"
