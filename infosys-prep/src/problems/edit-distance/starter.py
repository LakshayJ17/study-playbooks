# Edit Distance
#
# Input:
#   the words a and b, on one line
#   (a b) or on two lines
# Output:
#   the fewest edits (insert, delete or
#   replace one letter) to turn a into b
#
# Limits: each word has 1 to 1000
#         lowercase letters
#
# Sample input:
#   kitten sitting
# Sample output:
#   3
import sys


def solve(a, b):
    # Write your logic here and return the answer.
    # your code here

    return 0


# the words may be on one line or two, so read
# all the words at once
data = sys.stdin.read().split()
a = data[0]
b = data[1]

print(solve(a, b))
