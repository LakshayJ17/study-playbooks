# Search in a Rotated Sorted Array
#
# Input:
#   line 1: n target   (n = how many numbers)
#   line 2: the n numbers, all different
#           (a sorted list, cut and rotated)
# Output:
#   the position of target (counting from 0),
#   or -1 if it is not in the list
#
# Limits: 1 <= n <= 10^5,
#         each number -10^9 to 10^9
#
# Sample input:
#   8 9
#   15 18 22 29 3 7 9 12
# Sample output:
#   6


def solve(n, target, numbers):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, target = map(int, input().split())
numbers = list(map(int, input().split()))

print(solve(n, target, numbers))
