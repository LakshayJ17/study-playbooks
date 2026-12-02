import sys
sys.setrecursionlimit(10000)          # the calls go up to rows + cols = 1000 deep; Python stops at 1000 by default

MOD = 10**9 + 7

rows, cols = map(int, input().split())            # rows and cols = the size of the grid
grid = []                                         # grid[i][j] = 1 if cell (row i, column j) is blocked, 0 if open
for i in range(rows):
    grid.append(list(map(int, input().split())))

# memo[i][j] = number of paths from cell (i, j) to the end; -1 = not worked out yet
memo = [[-1] * cols for i in range(rows)]


def ways(i, j):
    if i >= rows or j >= cols or grid[i][j] == 1:
        return 0                      # off the grid or blocked: no path from here
    if i == rows - 1 and j == cols - 1:
        return 1                      # standing on the end: one path (stop here)
    if memo[i][j] != -1:
        return memo[i][j]             # asked before: reuse the saved answer
    memo[i][j] = (ways(i + 1, j) + ways(i, j + 1)) % MOD   # step down, or step right
    return memo[i][j]


print(ways(0, 0))
