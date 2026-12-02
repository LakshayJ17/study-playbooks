# Brute force: simulate minute by minute, scanning the whole grid each minute
import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = []
    for r in range(R):
        start = 2 + r * C
        grid.append([int(x) for x in data[start:start + C]])

    dr = [-1, 1, 0, 0]   # up, down, left, right
    dc = [0, 0, -1, 1]

    minutes = 0
    while True:
        fresh = sum(row.count(1) for row in grid)
        if fresh == 0:
            print(minutes)               # nothing fresh is left
            return
        next_grid = [row[:] for row in grid]   # a copy, so new rot waits for the next minute
        changed = False
        for r in range(R):
            for c in range(C):
                if grid[r][c] == 1:
                    for k in range(4):   # does this fresh orange touch a rotten one?
                        nr, nc = r + dr[k], c + dc[k]
                        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 2:
                            next_grid[r][c] = 2
                            changed = True
                            break
        if not changed:
            print(-1)                    # fresh oranges are left, but none can rot any more
            return
        grid = next_grid
        minutes += 1


main()
