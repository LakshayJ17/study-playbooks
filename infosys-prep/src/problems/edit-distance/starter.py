# Edit Distance
#
# Input:
#   the words source and target, on one
#   line or on two lines
# Output:
#   the fewest edits (insert, delete or
#   replace one letter) to turn source
#   into target
#
# Limits: each word has 1 to 1000
#         lowercase letters
#
# Sample input:
#   kitten sitting
# Sample output:
#   3
import sys


def solve(source, target):
    # Write your logic here and return the answer.
    # your code here

    return 0


# the words may be on one line or two, so read
# all the words at once
source, target = sys.stdin.read().split()

print(solve(source, target))
