import sys
from bisect import bisect_left, bisect_right


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = sorted(map(int, data[2:2 + n]))   # sort first: equal values now sit side by side

    pairs = 0
    for i in range(n):
        need = k - a[i]
        # count copies of need to the RIGHT of i, so each pair (i, j) with i < j is counted once
        pairs += bisect_right(a, need, i + 1) - bisect_left(a, need, i + 1)

    print(pairs)


main()
