"""Stress test for kadane: the largest total of a non-empty block of neighbours."""


def gen(rng):
    n = rng.randint(1, 9)
    kind = rng.randint(0, 4)
    if kind == 0:
        a = [rng.randint(-6, -1) for _ in range(n)]                     # all negative
    elif kind == 1:
        a = [rng.randint(-6, 6)] * n                                     # all equal
    elif kind == 2:
        a = [rng.choice([-10**9, 10**9, 0]) for _ in range(n)]           # extremes of the range
    else:
        a = [rng.randint(-6, 6) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    return str(max(sum(a[i:j + 1]) for i in range(n) for j in range(i, n)))


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
