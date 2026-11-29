import sys
from collections import Counter


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # a mountain looks like: c, c+1, c+2, ..., c+2, c+1, c
    # position i must hold c + (distance of i from the nearer end)
    count = Counter()               # count[c] = how many elements vote for c
    for i in range(n):
        dist = min(i, n - 1 - i)
        c = a[i] - dist             # the c this element "votes" for
        count[c] += 1

    # keep the elements that agree on the most popular c, change the rest
    best = max(count.values())      # the most votes that any one c gets
    print(n - best)


main()
