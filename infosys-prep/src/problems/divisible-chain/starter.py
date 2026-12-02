# Count Divisible-Chain Arrays
#
# Input:
#   line 1: n length   (n = the largest
#           value allowed, length = how
#           many elements; they may also
#           come on two lines)
# Output:
#   how many arrays of that length have
#   every element from 1 to n, each one
#   dividing the next, modulo 10000
#
# Limits: n <= 10^5, length <= 20
#
# Sample input:
#   3 2
# Sample output:
#   5
import sys


def solve(n, length):
    # Write your logic here and return the answer.
    # your code here

    return 0


# n and length may be on one line or two, so
# read all the numbers at once
n, length = map(int, sys.stdin.read().split())

print(solve(n, length))
