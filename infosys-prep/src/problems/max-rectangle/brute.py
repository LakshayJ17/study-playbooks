# Brute force: try every rectangle and check that all its cells are 1
rows, cols = map(int, input().split())
grid = [list(map(int, input().split())) for _ in range(rows)]

best = 0
# a rectangle = top row, bottom row, left column, right column
for top in range(rows):
    for bottom in range(top, rows):
        for left in range(cols):
            for right in range(left, cols):
                all_ones = True
                for row in range(top, bottom + 1):          # check every cell inside it
                    for col in range(left, right + 1):
                        if grid[row][col] == 0:
                            all_ones = False
                if all_ones:
                    best = max(best, (bottom - top + 1) * (right - left + 1))
print(best)
