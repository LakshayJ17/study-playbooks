n = int(input())                      # n = how many rows (and columns)
grid = []
for row in range(n):
    grid.append(list(map(int, input().split())))

# step 1: transpose, so that row r becomes column r (swap across the main diagonal)
for row in range(n):
    for col in range(row + 1, n):     # only cells right of the diagonal, so each pair is swapped once
        grid[row][col], grid[col][row] = grid[col][row], grid[row][col]

# step 2: reverse every row (swap the left half with the right half)
for row in range(n):
    for col in range(n // 2):
        grid[row][col], grid[row][n - 1 - col] = grid[row][n - 1 - col], grid[row][col]

for line in grid:
    print(' '.join(map(str, line)))
