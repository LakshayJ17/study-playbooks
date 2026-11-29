"""Stress test for three-sum: count the different triplets (by value) that add up to 0, then list them
in increasing order, each as x y z with x <= y <= z."""
from itertools import combinations


def gen(rng):
    n = rng.randint(3, 9)
    pick = rng.random()
    if pick < 0.15:
        a = [0] * n                                              # all equal (and zero)
    elif pick < 0.3:
        a = [rng.choice([-100000, 50000, 100000, -50000, 0]) for _ in range(n)]   # extremes
    else:
        a = [rng.randint(-4, 4) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    triplets = set()
    for p, q, r in combinations(range(n), 3):                   # every choice of three different places
        if a[p] + a[q] + a[r] == 0:
            triplets.add(tuple(sorted((a[p], a[q], a[r]))))
    lines = [str(len(triplets))] + [f"{x} {y} {z}" for x, y, z in sorted(triplets)]
    return '\n'.join(lines)


def big(rng):
    n = 3000
    a = [rng.randint(-100000, 100000) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
