import sys

MOD = 10000   # the modulus reported for this problem; check your statement


def count(n, k, last, length):
    # number of ways to finish an array that has `length` elements and ends with `last`
    if length == k:
        return 1                              # the array is full: one valid array
    total = 0
    for nxt in range(1, n + 1):               # try every value for the next place
        if nxt % last == 0:                   # it must be a multiple of the last element
            total = (total + count(n, k, nxt, length + 1)) % MOD
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])

    total = 0
    for first in range(1, n + 1):             # any value can start the array
        total = (total + count(n, k, first, 1)) % MOD
    print(total)


main()
