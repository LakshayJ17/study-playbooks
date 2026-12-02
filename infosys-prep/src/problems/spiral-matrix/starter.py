# Spiral Order of a Matrix
#
# Input:
#   line 1: rows cols   (the size of the grid)
#   next rows lines: cols numbers each (one row)
# Output:
#   all rows x cols numbers in spiral order
#   (right, down, left, up, then inwards),
#   on one line, separated by spaces
#
# Limits: 1 <= rows, cols <= 500
#         (the grid need not be square)
#
# Sample input:
#   3 4
#   1 2 3 4
#   5 6 7 8
#   9 10 11 12
# Sample output:
#   1 2 3 4 8 12 11 10 9 5 6 7


def solve(rows, cols, grid):
    # Write your logic here and return the answer.
    # Return the numbers in spiral order, as a list.
    # your code here

    return []


rows, cols = map(int, input().split())
grid = []
for i in range(rows):
    grid.append(list(map(int, input().split())))

order = solve(rows, cols, grid)
print(' '.join(map(str, order)))
