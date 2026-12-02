# Largest Rectangle of 1s
#
# Input:
#   line 1: rows cols   (the grid size)
#   next rows lines: cols numbers, each 0 or 1
#                 (the grid)
# Output:
#   the area (number of cells) of the
#   largest rectangle made only of 1s;
#   0 if there is no 1
#
# Limits: 1 <= rows, cols <= 500
#
# Sample input:
#   4 5
#   0 1 1 0 1
#   1 1 1 1 0
#   1 1 1 1 1
#   1 1 1 0 1
# Sample output:
#   9


def solve(rows, cols, grid):
    # Write your logic here and return the answer.
    # your code here

    return 0


rows, cols = map(int, input().split())
grid = []
for row in range(rows):
    grid.append(list(map(int, input().split())))

print(solve(rows, cols, grid))
