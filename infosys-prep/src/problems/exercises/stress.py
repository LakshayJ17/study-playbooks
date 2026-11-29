"""Stress test for exercises: fewest exercises (each at most twice) whose drains add up to at least energy."""
from itertools import product


def gen(rng):
    n = rng.randint(1, 5)
    drain = [rng.randint(1, rng.choice([3, 10])) for _ in range(n)]
    energy = rng.randint(1, 30)
    return f"{energy} {n}\n{' '.join(map(str, drain))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    energy, n, drain = nums[0], nums[1], nums[2:]
    best = None
    # do each exercise 0, 1 or 2 times: try all 3^n plans
    for times in product(range(3), repeat=n):
        total = sum(t * d for t, d in zip(times, drain))
        used = sum(times)
        if total >= energy and (best is None or used < best):
            best = used
    return str(best if best is not None else -1)


def big(rng):
    # limits: energy, n and every drain from 1 to 10^5
    n = 100000
    drain = [rng.randint(1, 100000) for _ in range(n)]
    drain[rng.randrange(n)] = 1
    return f"100000 {n}\n{' '.join(map(str, drain))}\n"
