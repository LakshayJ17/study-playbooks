# Brute force: fill the places one by one, trying every value 1..n that is a multiple of the last one
import sys

MOD = 10000   # the modulus reported for this problem; check your statement


def count(last, filled):
    # how many ways to finish an array that has 'filled' elements and ends with 'last'
    if filled == length:
        return 1                              # the array is full: one valid array
    total = 0
    for next_value in range(1, n + 1):        # try every value for the next place
        if next_value % last == 0:            # it must be a multiple of the last element
            total = (total + count(next_value, filled + 1)) % MOD
    return total


# n and length may come on one line or on two lines, so read all the numbers at once
n, length = map(int, sys.stdin.read().split())

total = 0
for first in range(1, n + 1):                 # any value can start the array
    total = (total + count(first, 1)) % MOD
print(total)
