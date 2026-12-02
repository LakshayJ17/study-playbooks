# First Occurrence in a Sorted Array
#
# Input:
#   line 1: n target   (n = how many
#           numbers, target = the value
#           to find)
#   line 2: the n numbers, sorted from
#           small to big
# Output:
#   the position (from 0) of the first copy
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


def solve(n, target, numbers):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, target = map(int, input().split())
numbers = list(map(int, input().split()))

print(solve(n, target, numbers))
