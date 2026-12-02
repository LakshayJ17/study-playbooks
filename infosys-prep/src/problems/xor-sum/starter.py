# Maximum Xor-Sum
#
# Input:
#   line 1: n limit   (n = how many numbers)
#   line 2: the n numbers
# Output:
#   the largest XorSum(x) for 0 <= x <= limit,
#   where XorSum(x) = (x ^ first number)
#                     + ... + (x ^ last number)
#
# Limits: n <= 10^5,
#         limit, each number <= 10^9
#
# Sample input:
#   3 7
#   1 6 3
# Sample output:
#   14


def solve(n, limit, numbers):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, limit = map(int, input().split())
numbers = list(map(int, input().split()))

print(solve(n, limit, numbers))
