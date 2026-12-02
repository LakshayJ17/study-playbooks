from collections import deque

rows, cols = map(int, input().split())          # the grid size
grid = [input().strip() for _ in range(rows)]   # each row is a line like "S..#"

# find the start S and the end E
for row in range(rows):
    for col in range(cols):
        if grid[row][col] == 'S':
            start_row, start_col = row, col
        elif grid[row][col] == 'E':
            end_row, end_col = row, col

# steps[row][col] = the fewest steps from S to this cell; -1 means "not visited yet"
steps = [[-1] * cols for _ in range(rows)]
steps[start_row][start_col] = 0
queue = deque([(start_row, start_col)])         # cells waiting to be explored, oldest first
moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]      # (row change, column change): up, down, left, right

while queue:
    row, col = queue.popleft()                  # oldest cell first: that is what makes it BFS
    if row == end_row and col == end_col:
        break                                   # reached E with the fewest steps
    for row_change, col_change in moves:
        next_row, next_col = row + row_change, col + col_change
        if 0 <= next_row < rows and 0 <= next_col < cols:                            # inside the grid
            if grid[next_row][next_col] != '#' and steps[next_row][next_col] == -1:   # open and not visited
                steps[next_row][next_col] = steps[row][col] + 1   # mark it visited the moment we ADD it
                queue.append((next_row, next_col))

print(steps[end_row][end_col])                  # still -1 if E was never reached
