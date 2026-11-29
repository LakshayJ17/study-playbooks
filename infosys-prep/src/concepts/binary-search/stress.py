"""Stress test for the binary-search template: lower bound of x in a sorted array, and integer square root of m."""
import math


def gen(rng):
    n = rng.choice([0, 1, 1, 2, 3, 5, 8, 10])
    lo_v, hi_v = rng.choice([(-5, 5), (1, 10), (-10**9, 10**9)])
    a = sorted(rng.randint(lo_v, hi_v) for _ in range(n))
    if n and rng.random() < 0.2:
        a = [a[0]] * n                                   # all values equal
    x = rng.choice([rng.randint(lo_v - 2, hi_v + 2), lo_v - 100, hi_v + 100] + a)
    kind = rng.random()
    if kind < 0.5:
        m = rng.randint(0, 200)                          # small m, including 0 and 1
    elif kind < 0.8:
        k = rng.randint(1, 10**9)
        m = min(10**18, max(0, k * k + rng.choice([-1, 0, 1])))   # just around a perfect square
    else:
        m = rng.choice([10**18, 10**18 - 1, 999999999999999999, 10**9, 2])
    return f"{n} {x}\n{' '.join(map(str, a))}\n{m}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, x = t[0], t[1]
    a, m = t[2:2 + n], t[2 + n]
    first = n                                            # walk left to right, stop at the first a[i] >= x
    for i in range(n):
        if a[i] >= x:
            first = i
            break
    if m <= 10**4:
        v = 0
        while (v + 1) * (v + 1) <= m:                    # count up one at a time
            v += 1
    else:
        v = math.isqrt(m)                                # exact integer square root from the library
    return f"{first}\n{v}"


def big(rng):
    n = 100000
    a = sorted(rng.randint(-10**9, 10**9) for _ in range(n))
    return f"{n} {rng.randint(-10**9, 10**9)}\n{' '.join(map(str, a))}\n{10**18}\n"
