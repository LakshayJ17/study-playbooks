# Count Subarrays with Sum K
#
# Input:
#   line 1: n target   (n = how many days)
#   line 2: the n profits, one per day
#           (losses are negative)
# Output:
#   how many stretches of consecutive days
#   add up to exactly target
#
# Limits: n <= 10^5,
#         -10^9 <= profit <= 10^9,
#         |target| <= 10^14
#
# Sample input:
#   6 3
#   3 4 -7 3 1 2
# Sample output:
#   5


def solve(n, target, profits):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, target = map(int, input().split())
profits = list(map(int, input().split()))

print(solve(n, target, profits))
