# Best Day to Buy and Sell
#
# Input:
#   line 1: n   (number of days)
#   line 2: n prices price[0] .. price[n-1]
#           in day order
# Output:
#   the largest profit from buying once and
#   selling on a later day (sell - buy),
#   or 0 if no trade makes money
#
# Limits: 1 <= n <= 10^5,
#         1 <= price <= 10^9
#
# Sample input:
#   6
#   6 2 9 5 1 4
# Sample output:
#   7


def solve(n, price):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
price = list(map(int, input().split()))

print(solve(n, price))
