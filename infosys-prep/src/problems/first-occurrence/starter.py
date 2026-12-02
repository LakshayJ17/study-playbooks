# First Occurrence in a Sorted Array
#
# Input:
#   line 1: n target   (n numbers, the
#           value to find)
#   line 2: n numbers a[0] .. a[n-1],
#           sorted from small to big
# Output:
#   the index (from 0) of the first copy
#   of target, or -1 if it is missing
#
# Limits: 1 <= n <= 10^6,
#         numbers from -10^9 to 10^9
#
# Sample input:
#   7 2
#   1 2 2 2 3 4 5
# Sample output:
#   1


def solve(n, target, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, target = map(int, input().split())
a = list(map(int, input().split()))

print(solve(n, target, a))
