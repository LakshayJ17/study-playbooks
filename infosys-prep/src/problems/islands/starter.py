# Number of Islands
#
# Input:
#   line 1: rows cols
#   then one line per row: cols
#           characters, 1 (land) or 0 (water)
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


def solve(rows, cols, grid):
    # Write your logic here and return the answer.
    # grid[row][col] is '1' (land) or '0' (water).
    # your code here

    return 0


rows, cols = map(int, input().split())
grid = []
for row in range(rows):
    grid.append(list(input().strip()))

print(solve(rows, cols, grid))
