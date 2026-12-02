# Rotting Oranges
#
# Input:
#   line 1: rows cols
#   next rows lines: cols numbers each
#     0 = empty, 1 = fresh, 2 = rotten
# Output:
#   the fewest minutes until no orange is
#   fresh, or -1 if some orange never rots
#   (0 if nothing is fresh at the start)
#
# Limits: 1 <= rows, cols <= 500
#
# Sample input:
#   3 5
#   2 1 1 0 1
#   1 0 1 1 1
#   0 1 1 1 2
# Sample output:
#   3


def solve(rows, cols, grid):
    # Write your logic here and return the answer.
    # your code here

    return 0


rows, cols = map(int, input().split())
grid = []
for row in range(rows):
    grid.append(list(map(int, input().split())))

print(solve(rows, cols, grid))
