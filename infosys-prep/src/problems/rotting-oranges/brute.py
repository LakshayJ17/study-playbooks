# Brute force: simulate minute by minute, scanning the whole grid each minute
rows, cols = map(int, input().split())
grid = []                                    # 0 = empty, 1 = fresh, 2 = rotten
for row in range(rows):
    grid.append(list(map(int, input().split())))

steps = [(-1, 0), (1, 0), (0, -1), (0, 1)]  # up, down, left, right

minutes = 0
while True:
    fresh = sum(line.count(1) for line in grid)
    if fresh == 0:
        break                                # nothing fresh is left: the answer is minutes
    next_grid = [line[:] for line in grid]   # a copy, so new rot waits for the next minute
    changed = False
    for row in range(rows):
        for col in range(cols):
            if grid[row][col] == 1:
                for step_row, step_col in steps:     # does this fresh orange touch a rotten one?
                    near_row, near_col = row + step_row, col + step_col
                    if 0 <= near_row < rows and 0 <= near_col < cols and grid[near_row][near_col] == 2:
                        next_grid[row][col] = 2
                        changed = True
                        break
    if not changed:
        minutes = -1                         # fresh oranges are left, but none can rot any more
        break
    grid = next_grid
    minutes += 1

print(minutes)
