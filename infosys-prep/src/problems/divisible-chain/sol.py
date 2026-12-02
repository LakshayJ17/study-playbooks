import sys

MOD = 10000   # the modulus reported for this problem; check your statement

# n and length may come on one line or on two lines, so read all the numbers at once
n, length = map(int, sys.stdin.read().split())   # n = the largest value allowed, length = how many elements

# ways[value] = how many valid arrays of the current length END with this value
ways = [0] + [1] * n              # length 1: every single value is one array (position 0 is not a value)

for step in range(1, length):     # grow the arrays by one element, length - 1 times
    new_ways = [0] * (n + 1)
    for value in range(1, n + 1):
        count = ways[value]       # arrays that end with this value
        if count == 0:
            continue              # adding 0 changes nothing
        # the next element must be a multiple of value: value, 2*value, 3*value, ...
        for multiple in range(value, n + 1, value):
            new_ways[multiple] = (new_ways[multiple] + count) % MOD
    ways = new_ways

total = sum(ways) % MOD           # every array ends with some value
print(total)
