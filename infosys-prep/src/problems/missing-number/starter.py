# Find the Missing Number
#
# Input:
#   line 1: n   (the cards were numbered 1 to n)
#   line 2: the n - 1 cards that are left
#           (this line is empty when n = 1)
# Output:
#   the one card from 1 to n that is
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


def solve(n, cards):
    # Write your logic here and return the answer.
    # your code here

    return 0


# Line 2 can be empty (n = 1) or wrap onto
# more lines, so read all the numbers at once.
numbers = list(map(int, sys.stdin.read().split()))
n = numbers[0]
cards = numbers[1:n]   # the n - 1 numbers after n

print(solve(n, cards))
