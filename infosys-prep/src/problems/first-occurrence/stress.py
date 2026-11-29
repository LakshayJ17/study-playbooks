"""Stress test for first-occurrence: index of the first target in a sorted list, or -1."""


def gen(rng):
    n = rng.randint(1, 10)
    lo = rng.choice([-3, 0, -10**9])
    a = sorted(rng.randint(lo, lo + 6) for _ in range(n))
    target = rng.choice([rng.randint(lo - 1, lo + 7), rng.choice(a)])
    return f"{n} {target}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, target, a = nums[0], nums[1], nums[2:]
    for i in range(n):          # walk from the left
        if a[i] == target:
            return str(i)
    return '-1'


def big(rng):
    n = 1000000
    a = sorted(rng.randint(-10**9, 10**9) for _ in range(n))
    target = a[n // 3]
    return f"{n} {target}\n{' '.join(map(str, a))}\n"
