"""Stress test for the prefix-sum template: n numbers, then q queries l r (0-based, both ends
included); print the sum of a[l..r] for each query."""


def gen(rng):
    n = rng.randint(1, 8)
    kind = rng.randint(1, 4)
    if kind == 1:                                   # all equal
        a = [rng.randint(-5, 5)] * n
    elif kind == 2:                                 # extremes of the range
        a = [rng.choice([-10**9, 10**9]) for _ in range(n)]
    else:
        a = [rng.randint(-10, 10) for _ in range(n)]
    q = rng.randint(1, 6)
    qs = []
    for _ in range(q):
        l = rng.randint(0, n - 1)
        r = rng.randint(l, n - 1)
        qs.append(f"{l} {r}")
    return f"{n}\n{' '.join(map(str, a))}\n{q}\n" + "\n".join(qs) + "\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n = t[0]
    a = t[1:1 + n]
    q = t[1 + n]
    out = []
    for k in range(q):
        l, r = t[2 + n + 2 * k], t[3 + n + 2 * k]
        total = 0
        for i in range(l, r + 1):                   # add the range one number at a time
            total += a[i]
        out.append(str(total))
    return "\n".join(out)


def big(rng):
    n = q = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    qs = []
    for _ in range(q):
        l = rng.randint(0, n - 1)
        qs.append(f"{l} {rng.randint(l, n - 1)}")
    return f"{n}\n{' '.join(map(str, a))}\n{q}\n" + "\n".join(qs) + "\n"
