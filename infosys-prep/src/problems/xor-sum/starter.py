# Maximum Xor-Sum
#
# Input:
#   line 1: n k   (n numbers, limit k)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   the largest XorSum(x) for 0 <= x <= k,
#   where XorSum(x) = (x ^ a[0]) + ...
#                     + (x ^ a[n-1])
#
# Limits: n <= 10^5,
#         k, a[i] <= 10^9
#
# Sample input:
#   1 0
#   989898
# Sample output:
#   989898


def solve(n, k, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, k = map(int, input().split())
a = list(map(int, input().split()))

print(solve(n, k, a))
