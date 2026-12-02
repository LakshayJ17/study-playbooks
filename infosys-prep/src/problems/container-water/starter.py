# Container With Most Water
#
# Input:
#   line 1: n   (n = how many poles)
#   line 2: the n pole heights
# Output:
#   the most water two poles i < j hold:
#   min(heights[i], heights[j]) * (j - i)
#
# Limits: 2 <= n <= 10^5,
#         0 <= each height <= 10^9
#
# Sample input:
#   8
#   2 7 3 6 4 8 1 5
# Sample output:
#   30


def solve(n, heights):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
heights = list(map(int, input().split()))

print(solve(n, heights))
