"""Stress test for partition-equal-subset: can the numbers be split into two groups with the same sum?"""
from itertools import product


def gen(rng):
    n = rng.randint(1, 9)
    top = rng.choice([3, 10, 100])
    a = [rng.randint(1, top) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    total = sum(a)
    # try every way to give each number to group A (1) or group B (0)
    for pick in product((0, 1), repeat=n):
        group_a = sum(x for x, p in zip(a, pick) if p)
        if 2 * group_a == total:
            return "Yes"
    return "No"


def big(rng):
    n = 200
    a = [rng.randint(1, 100) for _ in range(n)]
    if sum(a) % 2:
        a[0] = a[0] + 1 if a[0] < 100 else a[0] - 1   # make the total even, so the dp really runs
    return f"{n}\n{' '.join(map(str, a))}\n"
