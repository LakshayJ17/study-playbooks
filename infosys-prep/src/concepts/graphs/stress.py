"""Stress test for the graphs template: fewest steps from S to E in a grid with walls (BFS), or -1."""


def gen(rng):
    R, C = rng.randint(1, 5), rng.randint(1, 5)
    if R * C == 1:
        C = 2                                         # need room for both S and E
    wall = rng.choice([0.0, 0.2, 0.35, 0.5])
    g = [['#' if rng.random() < wall else '.' for _ in range(C)] for _ in range(R)]
    cells = [(r, c) for r in range(R) for c in range(C)]
    (sr, sc), (er, ec) = rng.sample(cells, 2)
    g[sr][sc], g[er][ec] = 'S', 'E'
    return f"{R} {C}\n" + '\n'.join(''.join(row) for row in g) + '\n'


def brute(inp):
    lines = inp.split('\n')
    R, C = map(int, lines[0].split())
    g = [lines[1 + r].strip() for r in range(R)]
    INF = 10**9
    d = [[INF] * C for _ in range(R)]
    for r in range(R):
        for c in range(C):
            if g[r][c] == 'S':
                d[r][c] = 0
    changed = True
    while changed:                                    # keep relaxing until no distance improves
        changed = False
        for r in range(R):
            for c in range(C):
                if g[r][c] == '#':
                    continue
                for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                    if 0 <= nr < R and 0 <= nc < C and d[nr][nc] + 1 < d[r][c]:
                        d[r][c] = d[nr][nc] + 1
                        changed = True
    for r in range(R):
        for c in range(C):
            if g[r][c] == 'E':
                return str(d[r][c] if d[r][c] < INF else -1)


def big(rng):
    R = C = 1000                                      # the page's largest grid: 1000 x 1000
    g = [['.' if rng.random() > 0.25 else '#' for _ in range(C)] for _ in range(R)]
    g[0][0], g[R - 1][C - 1] = 'S', 'E'
    g[0][1] = g[1][0] = g[R - 1][C - 2] = g[R - 2][C - 1] = '.'
    return f"{R} {C}\n" + '\n'.join(''.join(row) for row in g) + '\n'
