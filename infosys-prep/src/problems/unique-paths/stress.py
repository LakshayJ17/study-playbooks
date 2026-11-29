"""Stress test for unique-paths: paths from top-left to bottom-right moving right or down, avoiding 1s, modulo 10^9 + 7."""

MOD = 10**9 + 7


def gen(rng):
    R, C = rng.randint(1, 5), rng.randint(1, 5)
    p = rng.choice([0.0, 0.15, 0.3])                  # share of blocked cells (start and end may be blocked too)
    rows = [' '.join('1' if rng.random() < p else '0' for _ in range(C)) for _ in range(R)]
    return f"{R} {C}\n" + '\n'.join(rows) + '\n'


def brute(inp):
    data = list(map(int, inp.split()))
    R, C = data[0], data[1]
    grid = [data[2 + r * C: 2 + (r + 1) * C] for r in range(R)]

    def walk(r, c):
        # follow every path one by one and count the ones that reach the end
        if r >= R or c >= C or grid[r][c] == 1:
            return 0
        if (r, c) == (R - 1, C - 1):
            return 1
        return walk(r + 1, c) + walk(r, c + 1)

    return str(walk(0, 0) % MOD)


def big(rng):
    R = C = 500
    rows = []
    for r in range(R):
        rows.append(' '.join('1' if rng.random() < 0.05 and (r, c) not in ((0, 0), (R - 1, C - 1)) else '0' for c in range(C)))
    return f"{R} {C}\n" + '\n'.join(rows) + '\n'
