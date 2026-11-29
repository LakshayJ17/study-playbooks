import sys


def main():
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    wt = list(map(int, data[2:2 + n]))
    val = list(map(int, data[2 + n:2 + 2 * n]))

    dp = [0] * (W + 1)   # dp[w] = best value with capacity w, using items seen so far
    for i in range(n):
        # go DOWN so dp[w - wt[i]] still means "without item i" (each item once)
        for w in range(W, wt[i] - 1, -1):
            take = dp[w - wt[i]] + val[i]
            if take > dp[w]:
                dp[w] = take

    print(dp[W])


main()
