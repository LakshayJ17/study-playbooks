# Next Greater Element
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   for each number, the first strictly
#   bigger number to its right (-1 if
#   none), all on one line, separated by
#   spaces
#
# Limits: n <= 10^5
#
# Sample input:
#   3
#   1 3 2
# Sample output:
#   3 -1 -1


def solve(n, a):
    # Write your logic here and return the answer.
    # Return the n answers as a list.
    # your code here

    return []


n = int(input())
a = list(map(int, input().split()))

ans = solve(n, a)
print(' '.join(map(str, ans)))
