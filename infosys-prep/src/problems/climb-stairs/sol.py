import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])

    # dp[i] = number of ways to reach step i
    # (n + 2 cells, so that dp[2] exists even when n = 1)
    dp = [0] * (n + 2)
    dp[1] = 1          # step 1: only "1"
    dp[2] = 2          # step 2: "1+1" or "2"

    for i in range(3, n + 1):
        # the last move was 1 step (from step i - 1) or 2 steps (from step i - 2)
        dp[i] = (dp[i - 1] + dp[i - 2]) % MOD

    print(dp[n])


main()
