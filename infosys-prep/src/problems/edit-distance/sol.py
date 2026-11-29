import sys


def main():
    data = sys.stdin.read().split()
    a, b = data[0], data[1]
    m, n = len(a), len(b)

    # dp[i][j] = fewest edits to turn the first i letters of a
    #            into the first j letters of b
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i          # delete all i letters to get an empty word
    for j in range(n + 1):
        dp[0][j] = j          # insert all j letters into an empty word

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]          # same last letter: no edit needed
            else:
                replace = dp[i - 1][j - 1]   # replace a's letter with b's letter
                delete = dp[i - 1][j]        # delete a's letter
                insert = dp[i][j - 1]        # insert b's letter
                dp[i][j] = 1 + min(replace, delete, insert)

    print(dp[m][n])


main()
