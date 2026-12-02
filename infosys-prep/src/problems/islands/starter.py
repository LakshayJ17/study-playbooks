# Number of Islands
#
# Input:
#   line 1: R C   (rows, columns)
#   next R lines: C characters, 1 (land)
#           or 0 (water), no spaces
# Output:
#   the number of islands (land cells
#   joined up, down, left or right;
#   diagonals do not count)
#
# Limits: plan for grids up to
#         1000 x 1000
#
# Sample input:
#   4 5
#   11110
#   11010
#   11000
#   00000
# Sample output:
#   1


def solve(R, C, grid):
    # Write your logic here and return the answer.
    # grid[r][c] is '1' (land) or '0' (water).
    # your code here

    return 0


R, C = map(int, input().split())
grid = []
for r in range(R):
    grid.append(list(input().strip()))

print(solve(R, C, grid))
