def place(row):
    # queen_col[earlier] = the column of the queen in each earlier row
    if row == n:
        return 1                                  # every row has a queen: one complete way
    ways = 0
    for col in range(n):
        safe = True
        for earlier in range(row):                # compare with every queen already on the board
            # same column, or as many columns apart as rows apart (same diagonal)
            if queen_col[earlier] == col or abs(queen_col[earlier] - col) == row - earlier:
                safe = False
                break
        if safe:
            queen_col[row] = col                  # choose: the next col simply overwrites it, so no un-choose step
            ways += place(row + 1)                # explore the rows below
    return ways


n = int(input())                                  # the board is n x n
queen_col = [0] * n
print(place(0))
