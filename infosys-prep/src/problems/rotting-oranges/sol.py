from collections import deque

rows, cols = map(int, input().split())
grid = []                                    # 0 = empty, 1 = fresh, 2 = rotten
for row in range(rows):
    grid.append(list(map(int, input().split())))

steps = [(-1, 0), (1, 0), (0, -1), (0, 1)]  # up, down, left, right

# every rotten orange goes into the queue first: they all start spreading at minute 0
queue = deque()                              # a line of cells: add at the back, take from the front
fresh = 0                                    # how many fresh oranges are left
for row in range(rows):
    for col in range(cols):
        if grid[row][col] == 2:
            queue.append((row, col))
        elif grid[row][col] == 1:
            fresh += 1

minutes = 0
while queue and fresh > 0:
    minutes += 1                             # one more minute passes
    # spread only from the oranges that were rotten when this minute began
    for i in range(len(queue)):              # len(queue) is measured once, before new oranges join
        row, col = queue.popleft()
        for step_row, step_col in steps:
            near_row, near_col = row + step_row, col + step_col     # a neighbour of (row, col)
            if 0 <= near_row < rows and 0 <= near_col < cols and grid[near_row][near_col] == 1:
                grid[near_row][near_col] = 2     # it rots now; marked at once, so it joins the queue once
                fresh -= 1
                queue.append((near_row, near_col))

if fresh > 0:
    print(-1)                                # some fresh orange can never be reached
else:
    print(minutes)
