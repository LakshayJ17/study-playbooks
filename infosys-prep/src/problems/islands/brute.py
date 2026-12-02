# Brute force: give each land cell its own label and let the smallest label spread until nothing changes.
rows, cols = map(int, input().split())
grid = [input().strip() for _ in range(rows)]

moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]   # up, down, left, right

# every land cell starts with its own label row * cols + col; water gets -1
labels = [[row * cols + col if grid[row][col] == '1' else -1 for col in range(cols)] for row in range(rows)]

changed = True
while changed:                       # repeat whole passes until nothing changes
    changed = False
    for row in range(rows):
        for col in range(cols):
            if labels[row][col] == -1:
                continue
            for move in moves:       # take the smallest label of a land neighbour
                next_row, next_col = row + move[0], col + move[1]
                if 0 <= next_row < rows and 0 <= next_col < cols:
                    near = labels[next_row][next_col]
                    if near != -1 and near < labels[row][col]:
                        labels[row][col] = near
                        changed = True

# now every island shares one label: count the different labels
different = set()
for row in range(rows):
    for col in range(cols):
        if labels[row][col] != -1:
            different.add(labels[row][col])
print(len(different))
