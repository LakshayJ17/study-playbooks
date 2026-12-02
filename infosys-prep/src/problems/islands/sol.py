from collections import deque

rows, cols = map(int, input().split())
grid = [list(input().strip()) for _ in range(rows)]    # grid[row][col] is '1' (land) or '0' (water)

moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]             # up, down, left, right
islands = 0

for row in range(rows):
    for col in range(cols):
        if grid[row][col] != '1':
            continue
        islands += 1                 # new, unvisited land: a new island
        grid[row][col] = '0'         # sink it so we never count it again
        queue = deque([(row, col)])
        while queue:
            cell_row, cell_col = queue.popleft()       # the cell we take out of the queue
            for move in moves:
                next_row, next_col = cell_row + move[0], cell_col + move[1]
                if 0 <= next_row < rows and 0 <= next_col < cols and grid[next_row][next_col] == '1':
                    grid[next_row][next_col] = '0'     # mark when adding, not when removing
                    queue.append((next_row, next_col))

print(islands)
