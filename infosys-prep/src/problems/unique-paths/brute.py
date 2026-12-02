# Brute force: walk every path one by one (down or right) and count those that reach the end
import sys
sys.setrecursionlimit(10000)          # the walk can go rows + cols deep; Python stops at 1000 by default

MOD = 10**9 + 7

rows, cols = map(int, input().split())            # rows and cols = the size of the grid
grid = []                                         # grid[i][j] = 1 if cell (row i, column j) is blocked, 0 if open
for i in range(rows):
    grid.append(list(map(int, input().split())))


def walk(i, j):
    # the number of paths from cell (i, j) to the end
    if i >= rows or j >= cols or grid[i][j] == 1:
        return 0                              # off the grid or blocked: a dead end
    if i == rows - 1 and j == cols - 1:
        return 1                              # reached the end: one path
    return walk(i + 1, j) + walk(i, j + 1)    # try a step down, then a step right


print(walk(0, 0) % MOD)
