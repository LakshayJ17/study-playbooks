import sys
from bisect import bisect_left


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    prefix = [0] * (n + 1)          # prefix[d] = total of days 1..d; prefix[0] = 0 stands for "before day 1"
    for d in range(1, n + 1):
        prefix[d] = prefix[d - 1] + a[d - 1]

    # sort the (total, day) pairs: equal totals sit together, in day order
    pairs = sorted((prefix[d], d) for d in range(n + 1))

    count = 0
    for d in range(1, n + 1):
        need = prefix[d] - k        # a stretch ending on day d starts right after a day whose total is need
        # the pairs (need, e) with e < d sit between these two positions
        count += bisect_left(pairs, (need, d)) - bisect_left(pairs, (need, -1))

    print(count)


main()
