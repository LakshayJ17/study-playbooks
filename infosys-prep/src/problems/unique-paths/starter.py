# Grid Paths with Blocked Cells
#
# Input:
#   line 1: R C   (rows, columns)
#   next R lines: C numbers each
#     0 = open, 1 = blocked
# Output:
#   the number of paths from the top-left
#   cell to the bottom-right cell, each step
#   one right or one down, modulo 10^9 + 7
#   (0 if the start or end is blocked)
#
# Limits: 1 <= R, C <= 500
#
# Sample input:
#   3 4
#   0 0 0 0
#   0 1 0 0
#   0 0 0 0
# Sample output:
#   4


def solve(R, C, grid):
    # Write your logic here and return the answer.
    # your code here

    return 0


R, C = map(int, input().split())
grid = []
for i in range(R):
    grid.append(list(map(int, input().split())))

print(solve(R, C, grid))
