"""Stress test for missing-number: the numbers 1..n with exactly one missing; print the missing one."""


def gen(rng):
    n = rng.randint(1, 10)
    missing = rng.randint(1, n)
    a = [v for v in range(1, n + 1) if v != missing]
    rng.shuffle(a)
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    for v in range(1, n + 1):          # check every candidate against the whole list
        if v not in a:
            return str(v)
    return 'none'


def big(rng):
    n = 100000
    missing = rng.randint(1, n)
    a = [v for v in range(1, n + 1) if v != missing]
    rng.shuffle(a)
    return f"{n}\n{' '.join(map(str, a))}\n"
