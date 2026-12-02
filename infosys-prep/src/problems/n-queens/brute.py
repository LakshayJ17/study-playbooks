# Brute force: try every board with one queen per row and per column, then check the diagonals
from itertools import permutations


def safe(queen_col):
    # True if no two queens share a diagonal (as many columns apart as rows apart)
    for upper in range(n):
        for lower in range(upper + 1, n):
            if abs(queen_col[upper] - queen_col[lower]) == lower - upper:
                return False
    return True


n = int(input())                                  # the board is n x n
ways = 0
# queen_col[row] = the column of the queen in that row; every order of the columns
# gives each row one queen and each column one queen
for queen_col in permutations(range(n)):
    if safe(queen_col):                           # check the full board only at the end
        ways += 1
print(ways)
