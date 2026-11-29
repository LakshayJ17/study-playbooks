import sys


def place(row, n, queen):
    # queen[r] = the column of the queen in row r, for every row r above this one
    if row == n:
        return 1                    # every row has a queen: one complete way
    ways = 0
    for c in range(n):
        safe = True
        for r in range(row):        # compare with every queen already on the board
            # same column, or as many columns apart as rows apart (same diagonal)
            if queen[r] == c or abs(queen[r] - c) == row - r:
                safe = False
                break
        if safe:
            queen[row] = c          # choose: the next c simply overwrites it, so no un-choose step
            ways += place(row + 1, n, queen)   # explore the rows below
    return ways


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    queen = [0] * n
    print(place(0, n, queen))


main()
