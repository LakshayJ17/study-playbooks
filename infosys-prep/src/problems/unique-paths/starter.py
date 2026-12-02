# Grid Paths with Blocked Cells
#
# Input:
#   line 1: rows cols   (the size of the grid)
#   next rows lines: cols numbers each
#     0 = open, 1 = blocked
# Output:
#   the number of paths from the top-left
#   cell to the bottom-right cell, each step
#   one right or one down, modulo 10^9 + 7
#   (0 if the start or end is blocked)
#
# Limits: 1 <= rows, cols <= 500
#
# Sample input:
#   3 4
#   0 0 0 0
#   0 1 0 0
#   0 0 0 0
# Sample output:
#   4


def solve(rows, cols, grid):
    # Write your logic here and return the answer.
    # your code here

    return 0


rows, cols = map(int, input().split())
grid = []
for i in range(rows):
    grid.append(list(map(int, input().split())))

print(solve(rows, cols, grid))
