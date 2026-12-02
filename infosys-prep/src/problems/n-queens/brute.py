import sys
from itertools import permutations


def safe(queen, n):
    # True if no two queens share a diagonal (as many columns apart as rows apart)
    for r1 in range(n):
        for r2 in range(r1 + 1, n):
            if abs(queen[r1] - queen[r2]) == r2 - r1:
                return False
    return True


def main():
    n = int(sys.stdin.read().split()[0])
    ways = 0
    # queen[r] = column of the queen in row r; every order of the columns gives
    # each row one queen and each column one queen
    for queen in permutations(range(n)):
        if safe(queen, n):          # check the full board only at the end
            ways += 1
    print(ways)


main()
