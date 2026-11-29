"""Stress test for sliding-window-max: the maximum of every window of k neighbours, left to right."""


def gen(rng):
    n = rng.randint(1, 10)
    k = rng.randint(1, n)
    pick = rng.random()
    if pick < 0.15:
        a = [rng.randint(-3, 3)] * n                                   # all equal
    elif pick < 0.3:
        a = [rng.choice([-10**9, 10**9, 0]) for _ in range(n)]         # extremes
    elif pick < 0.45:
        a = sorted(rng.randint(-9, 9) for _ in range(n))               # rising (or falling)
        if rng.random() < 0.5:
            a.reverse()
    else:
        a = [rng.randint(-5, 5) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, a = nums[0], nums[1], nums[2:]
    return ' '.join(str(max(a[i:i + k])) for i in range(n - k + 1))


def big(rng):
    n, k = 100000, 1000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, a))}\n"
