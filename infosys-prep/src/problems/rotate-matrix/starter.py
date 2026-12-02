# Rotate a Matrix by 90 Degrees
#
# Input:
#   line 1: n   (n = how many rows and columns)
#   next n lines: n numbers each (a row)
# Output:
#   the grid turned 90 degrees clockwise:
#   n lines, numbers separated by spaces
#   (extra: try it in place, no second grid)
#
# Limits: 1 <= n <= 500,
#         -10^9 <= each number <= 10^9
#
# Sample input:
#   3
#   1 2 3
#   4 5 6
#   7 8 9
# Sample output:
#   7 4 1
#   8 5 2
#   9 6 3


def solve(n, grid):
    # Write your logic here and return the answer.
    # Return the rotated grid (a list of rows).
    # your code here

    return []


n = int(input())
grid = []
for row in range(n):
    grid.append(list(map(int, input().split())))

rotated = solve(n, grid)
for line in rotated:
    print(' '.join(map(str, line)))
