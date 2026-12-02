# Brute force: print the top row, turn the rest a quarter turn anticlockwise, repeat
rows, cols = map(int, input().split())            # rows and cols = the size of the grid
grid = []
for i in range(rows):
    grid.append(list(map(int, input().split())))  # row i of the grid

order = []
while grid:
    order += grid.pop(0)                     # print the top row and throw it away
    rows_left = len(grid)                    # rows still in the grid
    width = len(grid[0]) if rows_left else 0 # numbers in each of those rows
    turned = []                              # the rest, turned anticlockwise
    for j in range(width - 1, -1, -1):       # the right column becomes the new top row
        turned.append([grid[i][j] for i in range(rows_left)])
    grid = turned

print(' '.join(map(str, order)))
