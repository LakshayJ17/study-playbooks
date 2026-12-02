rows, cols = map(int, input().split())
grid = [input().strip() for _ in range(rows)]

# cell (row, col) gets the number row * cols + col; every cell starts as its own group
parent = list(range(rows * cols))


def find(cell):                              # the leader of this cell's group
    while parent[cell] != cell:
        parent[cell] = parent[parent[cell]]  # skip a level, so later searches are shorter
        cell = parent[cell]
    return cell


islands = 0
for row in range(rows):
    for col in range(cols):
        if grid[row][col] != '1':
            continue
        islands += 1                         # count this land cell as a new island for now
        # join it with the land above and on the left; both were scanned already
        for next_row, next_col in ((row - 1, col), (row, col - 1)):
            if next_row >= 0 and next_col >= 0 and grid[next_row][next_col] == '1':
                leader = find(row * cols + col)             # leader of this cell's group
                other = find(next_row * cols + next_col)    # leader of the neighbour's group
                if leader != other:          # two different islands touch here
                    parent[leader] = other   # merge them into one group
                    islands -= 1

print(islands)
