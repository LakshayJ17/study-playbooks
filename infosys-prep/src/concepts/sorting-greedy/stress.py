"""Stress test for the sorting-greedy template (activity selection): n meetings start end;
print the most meetings one room can hold with no overlap (touching is allowed)."""
from itertools import combinations


def gen(rng):
    n = rng.randint(1, 8)
    if rng.random() < 0.15:                         # extremes of the range
        pts = [-10**9, 0, 10**9, 2 * 10**9]
        meetings = [tuple(sorted(rng.sample(pts, 2))) for _ in range(n)]
    elif rng.random() < 0.2:                        # all equal
        s = rng.randint(0, 5)
        meetings = [(s, s + rng.randint(1, 3))] * n
    else:
        meetings = []
        for _ in range(n):
            s = rng.randint(0, 9)
            meetings.append((s, s + rng.randint(1, 4)))
    return f"{n}\n" + "\n".join(f"{s} {e}" for s, e in meetings) + "\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n = t[0]
    m = [(t[1 + 2 * i], t[2 + 2 * i]) for i in range(n)]

    def clash(x, y):                                # they share some time (touching is fine)
        return x[0] < y[1] and y[0] < x[1]

    for size in range(n, 0, -1):                    # try the biggest groups first
        for group in combinations(m, size):
            if all(not clash(x, y) for x, y in combinations(group, 2)):
                return str(size)
    return "0"


def big(rng):
    n = 100000
    rows = []
    for _ in range(n):
        s = rng.randint(0, 10**9)
        rows.append(f"{s} {s + rng.randint(1, 10**6)}")
    return f"{n}\n" + "\n".join(rows) + "\n"
