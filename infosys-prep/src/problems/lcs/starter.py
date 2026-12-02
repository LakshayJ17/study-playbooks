# Longest Common Subsequence
#
# Input:
#   the strings s and t, on one line
#   (s t) or on two lines
# Output:
#   the length of the longest
#   subsequence of both s and t
#
# Limits: plan for strings up to about
#         1000 characters
#
# Sample input:
#   ABCBDAB BDCAB
# Sample output:
#   4
import sys


def solve(s, t):
    # Write your logic here and return the answer.
    # your code here

    return 0


# the strings may be on one line or two, so read
# all the words at once
data = sys.stdin.read().split()
s = data[0]
t = data[1]

print(solve(s, t))
