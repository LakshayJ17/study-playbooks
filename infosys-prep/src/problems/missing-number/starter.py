# Find the Missing Number
#
# Input:
#   line 1: n
#   line 2: the n - 1 numbers left,
#           a[0] .. a[n-2]
#           (this line is empty when n = 1)
# Output:
#   the one number from 1 to n that is
#   missing
#
# Limits: n <= 10^5; the numbers are all
#         different and between 1 and n
#
# Sample input:
#   6
#   3 1 6 2 5
# Sample output:
#   4

import sys


def solve(n, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


# Line 2 can be empty (n = 1) or wrap onto
# more lines, so read all the numbers at once.
data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n]))   # the n - 1 numbers after n

print(solve(n, a))
