# Longest Common Subsequence
#
# Input:
#   the strings first and second, on one
#   line (first second) or on two lines
# Output:
#   the length of the longest
#   subsequence of both strings
#
# Limits: plan for strings up to about
#         1000 characters
#
# Sample input:
#   ABCBDAB BDCAB
# Sample output:
#   4
import sys


def solve(first, second):
    # Write your logic here and return the answer.
    # your code here

    return 0


# the strings may be on one line or two, so read
# all the words at once
data = sys.stdin.read().split()
first = data[0]
second = data[1]

print(solve(first, second))
