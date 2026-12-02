# Product of Array Except Self
#
# Input:
#   line 1: n   (n = how many numbers)
#   line 2: the n numbers
# Output:
#   for each position i, the product of all
#   the other numbers (no division), on
#   one line, separated by spaces
#
# Limits: 2 <= n <= 10^5, each number -30 to 30;
#         every answer fits in a long
#
# Sample input:
#   4
#   2 3 4 5
# Sample output:
#   60 40 30 24


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the n answers as a list.
    # your code here

    return []


n = int(input())
numbers = list(map(int, input().split()))

answer = solve(n, numbers)
print(' '.join(map(str, answer)))
