import sys


def main():
    data = sys.stdin.read().split()
    n, amount = int(data[0]), int(data[1])
    coins = list(map(int, data[2:2 + n]))

    INF = amount + 1               # more coins than could ever be needed
    dp = [INF] * (amount + 1)      # dp[x] = fewest coins to make exactly x
    dp[0] = 0                      # zero coins make zero

    for x in range(1, amount + 1):
        for c in coins:
            # if the last coin is c, we first had to make x - c
            if c <= x and dp[x - c] + 1 < dp[x]:
                dp[x] = dp[x - c] + 1

    print(dp[amount] if dp[amount] != INF else -1)


main()
