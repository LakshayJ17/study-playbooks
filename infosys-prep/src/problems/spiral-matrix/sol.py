rows, cols = map(int, input().split())            # rows and cols = the size of the grid
grid = []
for i in range(rows):
    grid.append(list(map(int, input().split())))  # row i of the grid

top, bottom = 0, rows - 1        # the first and last row not printed yet
left, right = 0, cols - 1        # the first and last column not printed yet
order = []                       # the numbers in spiral order
while top <= bottom and left <= right:
    for j in range(left, right + 1):          # 1. top row, left to right
        order.append(grid[top][j])
    top += 1                                  # that row is done
    for i in range(top, bottom + 1):          # 2. right column, top to bottom
        order.append(grid[i][right])
    right -= 1                                # that column is done
    if top <= bottom:                         # 3. bottom row, right to left (only if a row is left)
        for j in range(right, left - 1, -1):
            order.append(grid[bottom][j])
        bottom -= 1
    if left <= right:                         # 4. left column, bottom to top (only if a column is left)
        for i in range(bottom, top - 1, -1):
            order.append(grid[i][left])
        left += 1

print(' '.join(map(str, order)))
