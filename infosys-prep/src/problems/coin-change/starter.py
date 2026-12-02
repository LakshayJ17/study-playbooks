# Minimum Coins
#
# Input:
#   line 1: n amount   (n = how many coin
#           values, then the amount to make)
#   line 2: n coin values
# Output:
#   the fewest coins that add up to
#   exactly amount (each coin can be used
#   any number of times), or -1
#
# Limits: 1 <= n <= 100,
#         0 <= amount <= 10^4,
#         every coin >= 1
#
# Sample input:
#   4 11
#   1 5 6 9
# Sample output:
#   2


def solve(n, amount, coins):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, amount = map(int, input().split())
coins = list(map(int, input().split()))

print(solve(n, amount, coins))
