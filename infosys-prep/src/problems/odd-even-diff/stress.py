"""Stress test for odd-even-diff: (sum at even positions) - (sum at odd positions), positions from 0."""


def gen(rng):
    n = rng.randint(1, 8)
    pick = rng.random()
    if pick < 0.3:
        a = [rng.choice([-10**9, 10**9]) for _ in range(n)]          # extremes, to catch int overflow
    elif pick < 0.45:
        a = [rng.randint(-5, 5)] * n                                  # all equal
    else:
        a = [rng.randint(-20, 20) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    even = sum(a[i] for i in range(n) if i in range(0, n, 2))
    odd = sum(a[i] for i in range(n) if i in range(1, n, 2))
    return str(even - odd)


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
