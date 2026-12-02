# Largest Rectangle of 1s
#
# Input:
#   line 1: R C   (rows, columns)
#   next R lines: C numbers, each 0 or 1
#                 (the grid)
# Output:
#   the area (number of cells) of the
#   largest rectangle made only of 1s;
#   0 if there is no 1
#
# Limits: 1 <= R, C <= 500
#
# Sample input:
#   4 5
#   0 1 1 0 1
#   1 1 1 1 0
#   1 1 1 1 1
#   1 1 1 0 1
# Sample output:
#   9


def solve(R, C, grid):
    # Write your logic here and return the answer.
    # your code here

    return 0


R, C = map(int, input().split())
grid = []
for r in range(R):
    grid.append(list(map(int, input().split())))

print(solve(R, C, grid))
