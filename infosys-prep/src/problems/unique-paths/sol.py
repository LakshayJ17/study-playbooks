MOD = 10**9 + 7

rows, cols = map(int, input().split())            # rows and cols = the size of the grid
grid = []                                         # grid[i][j] = 1 if cell (row i, column j) is blocked, 0 if open
for i in range(rows):
    grid.append(list(map(int, input().split())))

# paths[i][j] = number of paths from the start (0, 0) to cell (i, j), modulo MOD
paths = [[0] * cols for i in range(rows)]
for i in range(rows):                 # top row first, so the row above is always ready
    for j in range(cols):             # left to right, so the cell on the left is ready
        if grid[i][j] == 1:
            paths[i][j] = 0           # blocked: no path can stand here
        elif i == 0 and j == 0:
            paths[i][j] = 1           # the start: exactly one way to be here
        else:
            up = paths[i - 1][j] if i > 0 else 0       # paths that arrive from above
            left = paths[i][j - 1] if j > 0 else 0     # paths that arrive from the left
            paths[i][j] = (up + left) % MOD

print(paths[rows - 1][cols - 1])
