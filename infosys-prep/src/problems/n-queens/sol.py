def place(row):
    # returns the number of ways to fill rows row, row + 1, ..., n - 1
    if row == n:
        return 1                                  # base case: every row has a queen, so this board is one way
    ways = 0
    for col in range(n):
        # (row, col) is attacked if its column or one of its two diagonals already has a queen
        if column_used[col] or slash_used[row + col] or backslash_used[row - col + n - 1]:
            continue
        # choose: put a queen here and mark its column and both diagonals
        column_used[col] = True
        slash_used[row + col] = True
        backslash_used[row - col + n - 1] = True
        # explore: count every way to fill the rows below
        ways += place(row + 1)
        # un-choose: lift the queen, so the next column starts clean
        column_used[col] = False
        slash_used[row + col] = False
        backslash_used[row - col + n - 1] = False
    return ways


n = int(input())                                  # the board is n x n
column_used = [False] * n                         # column_used[col]: that column has a queen
slash_used = [False] * (2 * n - 1)                # slash_used[row + col]: that "/" diagonal has a queen
backslash_used = [False] * (2 * n - 1)            # backslash_used[row - col + n - 1]: that "\" diagonal has a queen
print(place(0))
