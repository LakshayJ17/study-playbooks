# Another way: rotate ring by ring; in each ring, four cells (top, right, bottom, left) trade places in one cycle.
n = int(input())                      # n = how many rows (and columns)
grid = []
for row in range(n):
    grid.append(list(map(int, input().split())))

for ring in range(n // 2):                     # ring 0 is the outer edge, ring 1 is one step in, ...
    for col in range(ring, n - 1 - ring):      # each cell of the ring's top side, except its last corner
        saved = grid[ring][col]                                       # save the top cell
        grid[ring][col] = grid[n - 1 - col][ring]                     # left   -> top
        grid[n - 1 - col][ring] = grid[n - 1 - ring][n - 1 - col]     # bottom -> left
        grid[n - 1 - ring][n - 1 - col] = grid[col][n - 1 - ring]     # right  -> bottom
        grid[col][n - 1 - ring] = saved                               # saved top -> right

for line in grid:
    print(' '.join(map(str, line)))
