# Wine Bottle Transport
#
# Input:
#   line 1: n   (n = how many houses in a line)
#   line 2: the n orders, one per house
#     order > 0: the house buys that many bottles
#     order < 0: the house sells that many bottles
#     (the numbers add up to 0)
# Output:
#   the least total work, where carrying one
#   bottle to the next-door house costs 1
#
# Limits: n <= 10^5, -1000 <= each order <= 1000
#
# Sample input:
#   5
#   5 -4 1 -3 1
# Sample output:
#   9


def solve(n, orders):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
orders = list(map(int, input().split()))

print(solve(n, orders))
