# Minimum Jumps to the End
#
# Input:
#   line 1: n   (number of places)
#   line 2: n numbers a[0] .. a[n-1]
#           (from place i you may jump
#           1 to a[i] places forward)
# Output:
#   the fewest jumps from place 0 to
#   place n-1, or -1 if you cannot
#   (0 when n = 1)
#
# Limits: 1 <= n <= 10^5,
#         0 <= a[i] <= 10^5
#
# Sample input:
#   7
#   2 3 1 1 2 0 1
# Sample output:
#   3


def solve(n, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
a = list(map(int, input().split()))

print(solve(n, a))
