# Brute force: fill a second grid, putting each number straight into its new place
n = int(input())                      # n = how many rows (and columns)
grid = []
for row in range(n):
    grid.append(list(map(int, input().split())))

rotated = [[0] * n for row in range(n)]          # the second n x n grid
for row in range(n):
    for col in range(n):
        rotated[col][n - 1 - row] = grid[row][col]   # (row, col) moves to (col, n - 1 - row)

for line in rotated:
    print(' '.join(map(str, line)))
