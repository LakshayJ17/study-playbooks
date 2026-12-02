# Count Subarrays with Sum K
#
# Input:
#   line 1: n k   (n days, target k)
#   line 2: n numbers a[0] .. a[n-1]
#           (losses are negative)
# Output:
#   how many stretches of consecutive days
#   add up to exactly k
#
# Limits: n <= 10^5,
#         -10^9 <= a[i] <= 10^9,
#         |k| <= 10^14
#
# Sample input:
#   6 3
#   3 4 -7 3 1 2
# Sample output:
#   5


def solve(n, k, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, k = map(int, input().split())
a = list(map(int, input().split()))

print(solve(n, k, a))
