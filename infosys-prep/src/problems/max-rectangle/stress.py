"""Stress test for max-rectangle: the largest rectangle made only of 1s in a 0/1 grid."""


def gen(rng):
    R, C = rng.randint(1, 5), rng.randint(1, 5)
    p = rng.choice([0.5, 0.75, 0.9, 1.0])               # share of 1s
    rows = [' '.join('1' if rng.random() < p else '0' for _ in range(C)) for _ in range(R)]
    return f"{R} {C}\n" + '\n'.join(rows) + '\n'


def brute(inp):
    data = list(map(int, inp.split()))
    R, C = data[0], data[1]
    g = [data[2 + r * C: 2 + (r + 1) * C] for r in range(R)]
    best = 0
    # try every rectangle: top row r1, bottom row r2, left column c1, right column c2
    for r1 in range(R):
        for r2 in range(r1, R):
            for c1 in range(C):
                for c2 in range(c1, C):
                    if all(g[r][c] == 1 for r in range(r1, r2 + 1) for c in range(c1, c2 + 1)):
                        best = max(best, (r2 - r1 + 1) * (c2 - c1 + 1))
    return str(best)


def big(rng):
    R = C = 500
    rows = [' '.join('1' if rng.random() < 0.97 else '0' for _ in range(C)) for _ in range(R)]
    return f"{R} {C}\n" + '\n'.join(rows) + '\n'
