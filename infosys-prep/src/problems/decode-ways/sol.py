import sys

MOD = 10**9 + 7


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    # dp[i] = number of ways to decode the first i digits, s[0:i], modulo MOD
    dp = [0] * (n + 1)
    dp[0] = 1                         # the empty start: one way (decode nothing yet)
    for i in range(1, n + 1):
        # the last letter uses ONE digit, s[i-1]: it must be 1..9 (a lone 0 is no letter)
        if s[i - 1] != '0':
            dp[i] = dp[i - 1]
        # the last letter uses TWO digits, s[i-2] and s[i-1]: together they must make 10..26
        if i >= 2:
            two = int(s[i - 2:i])
            if 10 <= two <= 26:
                dp[i] = (dp[i] + dp[i - 2]) % MOD

    print(dp[n])


main()
