"""Stress test for largest-number: glue the numbers in the order that makes the biggest number."""
from itertools import permutations

TRICKY = [0, 0, 1, 3, 30, 34, 5, 9, 10, 12, 121, 2, 20, 824, 8247, 9, 99, 909, 1000000000, 999999999]


def gen(rng):
    n = rng.randint(1, 6)
    kind = rng.random()
    if kind < 0.15:
        a = [0] * n                                   # all zeros: answer must be a single 0
    elif kind < 0.3:
        a = [rng.choice(TRICKY)] * n                  # all equal
    elif kind < 0.7:
        a = [rng.choice(TRICKY) for _ in range(n)]    # numbers where one is a prefix of another
    else:
        a = [rng.randint(0, rng.choice([9, 100, 10**9])) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = inp.split()
    n, a = int(nums[0]), nums[1:]
    # try every order, glue, and keep the largest value (int() also turns "000" into 0)
    return str(max(int(''.join(p)) for p in permutations(a)))


def big(rng):
    n = 100000
    a = [rng.choice([rng.randint(0, 10**9), rng.randint(0, 99), rng.choice(TRICKY)]) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
