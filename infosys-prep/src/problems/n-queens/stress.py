"""Stress test for n-queens: count the ways to place n queens so that no two attack."""
from itertools import permutations


def gen(rng):
    return f"{rng.randint(1, 8)}\n"


def brute(inp):
    n = int(inp.split()[0])
    ways = 0
    for cols in permutations(range(n)):         # one queen per row, every column used once
        if all(abs(cols[r1] - cols[r2]) != r2 - r1 for r1 in range(n) for r2 in range(r1 + 1, n)):
            ways += 1                            # no two queens share a diagonal
    return str(ways)


def big(rng):
    return "10\n"
