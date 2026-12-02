import sys


def hours_needed(pages, k):
    # one chapter at a time: a chapter of p pages takes p / k hours, rounded up
    total = 0
    for p in pages:
        total += (p + k - 1) // k
    return total


def main():
    data = sys.stdin.read().split()
    n, H = int(data[0]), int(data[1])
    pages = list(map(int, data[2:2 + n]))

    k = 1
    while hours_needed(pages, k) > H:   # try speeds 1, 2, 3, ... until one fits
        k += 1
    print(k)


main()
