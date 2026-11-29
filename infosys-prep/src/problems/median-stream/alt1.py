import sys
from bisect import insort


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    seen = []                                          # every number so far, always kept in sorted order
    out = []
    for t in range(n):
        x = int(data[1 + t])
        insort(seen, x)                                # binary search for the place, then slide the bigger ones right
        k = len(seen)
        if k % 2 == 1:
            median = float(seen[k // 2])               # odd count: the one in the middle
        else:
            median = (seen[k // 2 - 1] + seen[k // 2]) / 2   # even count: the two in the middle
        out.append(f"{median:.1f}")

    print(' '.join(out))


main()
