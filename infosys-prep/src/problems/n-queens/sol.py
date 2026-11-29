import sys


def place(row, n, cols, sums, diffs):
    # base case: every row has a queen, so this board is one complete way
    if row == n:
        return 1
    ways = 0
    for c in range(n):
        # (row, c) is attacked if its column or one of its two diagonals is taken
        if cols[c] or sums[row + c] or diffs[row - c + n - 1]:
            continue
        # choose: put a queen here and mark its column and diagonals
        cols[c] = True
        sums[row + c] = True
        diffs[row - c + n - 1] = True
        # explore: count every way to fill the rows below
        ways += place(row + 1, n, cols, sums, diffs)
        # un-choose: lift the queen so the next column starts clean
        cols[c] = False
        sums[row + c] = False
        diffs[row - c + n - 1] = False
    return ways


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cols = [False] * n             # cols[c]: column c already has a queen
    sums = [False] * (2 * n - 1)   # sums[r + c]: that "/" diagonal has a queen
    diffs = [False] * (2 * n - 1)  # diffs[r - c + n - 1]: that "\" diagonal has a queen
    print(place(0, n, cols, sums, diffs))


main()
