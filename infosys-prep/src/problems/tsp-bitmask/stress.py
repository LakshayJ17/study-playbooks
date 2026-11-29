"""Stress test for tsp-bitmask: the cheapest round trip from city 0 through every city and back."""
from itertools import permutations


def gen(rng):
    n = rng.randint(1, 6)
    top = rng.choice([5, 100, 10**9])
    cost = [[0 if i == j else rng.randint(0, top) for j in range(n)] for i in range(n)]   # may be one-way different
    return f"{n}\n" + '\n'.join(' '.join(map(str, row)) for row in cost) + '\n'


def brute(inp):
    nums = list(map(int, inp.split()))
    n = nums[0]
    cost = [nums[1 + i * n: 1 + (i + 1) * n] for i in range(n)]
    best = None
    # try every order of the other cities
    for order in permutations(range(1, n)):
        route = [0, *order, 0]
        total = sum(cost[route[k]][route[k + 1]] for k in range(n))
        if best is None or total < best:
            best = total
    return str(best)


def big(rng):
    n = 15
    cost = [[0 if i == j else rng.randint(1, 10**9) for j in range(n)] for i in range(n)]
    return f"{n}\n" + '\n'.join(' '.join(map(str, row)) for row in cost) + '\n'
