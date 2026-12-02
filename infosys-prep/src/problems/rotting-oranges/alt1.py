# Another way: no counting of queue levels. Each orange in the queue carries the minute it rotted;
# the answer is the biggest minute.
from collections import deque

rows, cols = map(int, input().split())
grid = []                                    # 0 = empty, 1 = fresh, 2 = rotten
for row in range(rows):
    grid.append(list(map(int, input().split())))

steps = [(-1, 0), (1, 0), (0, -1), (0, 1)]  # up, down, left, right

queue = deque()
fresh = 0
for row in range(rows):
    for col in range(cols):
        if grid[row][col] == 2:
            queue.append((row, col, 0))      # rotten at the start: minute 0
        elif grid[row][col] == 1:
            fresh += 1

minutes = 0
while queue:
    row, col, minute = queue.popleft()       # this orange rotted at this minute
    for step_row, step_col in steps:
        near_row, near_col = row + step_row, col + step_col
        if 0 <= near_row < rows and 0 <= near_col < cols and grid[near_row][near_col] == 1:
            grid[near_row][near_col] = 2     # its neighbour rots one minute later
            fresh -= 1
            queue.append((near_row, near_col, minute + 1))
            minutes = max(minutes, minute + 1)

if fresh > 0:
    print(-1)
else:
    print(minutes)
