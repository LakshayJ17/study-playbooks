"""Stress test for second-largest: the second largest DISTINCT value, or -1 if there is none."""


def gen(rng):
    n = rng.randint(1, 8)
    pick = rng.random()
    if pick < 0.2:
        a = [rng.randint(1, 5)] * n                                  # all equal
    elif pick < 0.4:
        a = [rng.choice([1, 10**9, 10**9 - 1]) for _ in range(n)]    # extremes
    else:
        a = [rng.randint(1, 6) for _ in range(n)]                    # small values, many repeats
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    distinct = sorted(set(a))              # each value once, smallest first
    return str(distinct[-2]) if len(distinct) >= 2 else '-1'


def big(rng):
    n = 100000
    a = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
