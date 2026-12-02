# Brute force: check every pair of positions i < j
import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    pairs = 0
    for i in range(n):                # the left card
        for j in range(i + 1, n):     # every card to its right
            if a[i] + a[j] == k:
                pairs += 1

    print(pairs)


main()
