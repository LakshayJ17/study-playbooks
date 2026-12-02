# Spiral Order of a Matrix
#
# Input:
#   line 1: r c   (rows, columns)
#   next r lines: c numbers each (a row)
# Output:
#   all r x c numbers in spiral order
#   (right, down, left, up, then inwards),
#   on one line, separated by spaces
#
# Limits: 1 <= r, c <= 500
#         (the grid need not be square)
#
# Sample input:
#   3 4
#   1 2 3 4
#   5 6 7 8
#   9 10 11 12
# Sample output:
#   1 2 3 4 8 12 11 10 9 5 6 7


def solve(r, c, mat):
    # Write your logic here and return the answer.
    # Return the numbers in spiral order.
    # your code here

    return []


r, c = map(int, input().split())
mat = []
for i in range(r):
    mat.append(list(map(int, input().split())))

ans = solve(r, c, mat)
print(' '.join(map(str, ans)))
