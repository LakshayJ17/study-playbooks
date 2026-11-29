import sys


def main():
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    wt = list(map(int, data[2:2 + n]))
    val = list(map(int, data[2 + n:2 + 2 * n]))

    # dp[i][w] = best value using only the first i items, with capacity w
    # row 0 (no items yet) stays all 0
    dp = [[0] * (W + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(W + 1):
            dp[i][w] = dp[i - 1][w]                            # leave item i (its weight is wt[i - 1])
            if wt[i - 1] <= w:
                take = dp[i - 1][w - wt[i - 1]] + val[i - 1]   # take it: the rest of the room comes from the row above
                if take > dp[i][w]:
                    dp[i][w] = take

    print(dp[n][W])


main()
