# Search in a Rotated Sorted Array
#
# Input:
#   line 1: n target
#   line 2: n different numbers a[0] .. a[n-1]
#           (a sorted list, cut and rotated)
# Output:
#   the index of target (counting from 0),
#   or -1 if it is not in the list
#
# Limits: 1 <= n <= 10^5,
#         -10^9 <= a[i] <= 10^9
#
# Sample input:
#   8 9
#   15 18 22 29 3 7 9 12
# Sample output:
#   6


def solve(n, target, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, target = map(int, input().split())
a = list(map(int, input().split()))

print(solve(n, target, a))
