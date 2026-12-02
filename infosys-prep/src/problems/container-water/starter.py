# Container With Most Water
#
# Input:
#   line 1: n   (number of poles)
#   line 2: n heights h[0] .. h[n-1]
# Output:
#   the most water two poles i < j hold:
#   min(h[i], h[j]) * (j - i)
#
# Limits: 2 <= n <= 10^5,
#         0 <= h[i] <= 10^9
#
# Sample input:
#   8
#   2 7 3 6 4 8 1 5
# Sample output:
#   30


def solve(n, h):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
h = list(map(int, input().split()))

print(solve(n, h))
