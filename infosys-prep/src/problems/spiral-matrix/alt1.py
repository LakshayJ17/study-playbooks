rows, cols = map(int, input().split())            # rows and cols = the size of the grid
grid = []
for i in range(rows):
    grid.append(list(map(int, input().split())))  # row i of the grid

# the four directions in turning order: right, down, left, up
row_step = [0, 1, 0, -1]           # how the row changes for one step in each direction
col_step = [1, 0, -1, 0]           # how the column changes
printed = [[False] * cols for i in range(rows)]
row, col, direction = 0, 0, 0      # start at the top-left cell, facing right (direction 0)
order = []
for step in range(rows * cols):    # every cell is printed exactly once
    order.append(grid[row][col])
    printed[row][col] = True
    next_row, next_col = row + row_step[direction], col + col_step[direction]    # the cell straight ahead
    if not (0 <= next_row < rows and 0 <= next_col < cols) or printed[next_row][next_col]:
        direction = (direction + 1) % 4                                          # a wall or a printed cell: turn right
        next_row, next_col = row + row_step[direction], col + col_step[direction]
    row, col = next_row, next_col

print(' '.join(map(str, order)))
