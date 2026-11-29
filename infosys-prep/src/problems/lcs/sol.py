import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    m, n = len(s), len(t)

    # dp[i][j] = LCS length of s[:i] and t[:j]; row 0 and column 0 stay 0
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1          # match: diagonal + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  # best of up and left

    print(dp[m][n])


main()
