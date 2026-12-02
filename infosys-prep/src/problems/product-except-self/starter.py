# Product of Array Except Self
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   for each place i, the product of all
#   the other numbers (no division), on
#   one line, separated by spaces
#
# Limits: 2 <= n <= 10^5, -30 <= a[i] <= 30;
#         every answer fits in a long
#
# Sample input:
#   4
#   2 3 4 5
# Sample output:
#   60 40 30 24


def solve(n, a):
    # Write your logic here and return the answer.
    # Return the n answers as a list.
    # your code here

    return []


n = int(input())
a = list(map(int, input().split()))

ans = solve(n, a)
print(' '.join(map(str, ans)))
