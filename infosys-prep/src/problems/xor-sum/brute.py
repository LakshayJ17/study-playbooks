# Brute force: try every x from 0 to k and add up x ^ v for every number v
import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    best = 0
    for x in range(k + 1):            # every allowed x
        total = 0
        for v in a:
            total += x ^ v            # XorSum(x), one number at a time
        best = max(best, total)

    print(best)


main()
