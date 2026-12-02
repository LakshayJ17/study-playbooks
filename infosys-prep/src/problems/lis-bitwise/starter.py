# LIS with a Bitwise Condition
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: the n numbers, all >= 0
# Output:
#   the length of the longest subsequence
#   that is strictly increasing and where
#   every two neighbours, left then right,
#   have (left & right) * 2 < (left | right)
#
# Limits: n <= 10^5, 0 <= each number <= 10^9
#
# Sample input:
#   5
#   15 6 5 12 1
# Sample output:
#   2


def solve(n, numbers):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
numbers = list(map(int, input().split()))

print(solve(n, numbers))
