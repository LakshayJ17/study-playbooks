import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    money = list(map(int, data[1:1 + n]))

    if n == 0:
        print(0)
        return

    # dp[i] = the most money we can take from houses 0..i
    dp = [0] * n
    dp[0] = money[0]                        # base: one house, rob it
    if n > 1:
        dp[1] = max(money[0], money[1])     # base: two neighbours, rob the richer one

    for i in range(2, n):
        skip = dp[i - 1]                    # leave house i: keep the best so far
        rob = dp[i - 2] + money[i]          # rob house i: house i-1 must stay untouched
        dp[i] = max(skip, rob)

    print(dp[n - 1])                        # answer: best over all houses


main()
