"""Stress test for rotting-oranges: minutes until no fresh orange is left, or -1."""


def gen(rng):
    R, C = rng.randint(1, 5), rng.randint(1, 5)
    w = rng.choice([[1, 6, 1], [1, 1, 1], [3, 3, 1], [0, 1, 0], [1, 8, 0]])   # weights for 0, 1, 2
    grid = [[rng.choices([0, 1, 2], weights=w)[0] for _ in range(C)] for _ in range(R)]
    return f"{R} {C}\n" + "\n".join(" ".join(map(str, row)) for row in grid) + "\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    R, C = nums[0], nums[1]
    grid = [nums[2 + r * C:2 + (r + 1) * C] for r in range(R)]
    minutes = 0
    while True:
        if not any(1 in row for row in grid):
            return str(minutes)
        new = [row[:] for row in grid]          # copy, so new rot does not spread in the same minute
        changed = False
        for r in range(R):
            for c in range(C):
                if grid[r][c] == 1:
                    for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 2:
                            new[r][c] = 2
                            changed = True
                            break
        if not changed:
            return "-1"
        grid = new
        minutes += 1


def big(rng):
    R = C = 500
    grid = [[1] * C for _ in range(R)]
    for r in range(1, R, 2):                    # walls with one gap: the rot must snake through
        for c in range(C):
            grid[r][c] = 0
        grid[r][C - 1 if r % 4 == 1 else 0] = 1
    grid[0][0] = 2
    return f"{R} {C}\n" + "\n".join(" ".join(map(str, row)) for row in grid) + "\n"
