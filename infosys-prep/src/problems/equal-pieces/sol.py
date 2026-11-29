import sys
from math import gcd


def main():
    s = sys.stdin.read().split()[0]

    # count how many times each letter appears
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1

    # every piece needs the same share of each letter,
    # so the number of pieces must divide every count
    pieces = 0
    for c in count.values():
        pieces = gcd(pieces, c)     # gcd(0, c) = c, so this starts correctly

    print(pieces)


main()
