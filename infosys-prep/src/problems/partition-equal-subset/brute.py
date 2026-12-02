# Brute force: try every way to put each number into group A or group B
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    total = sum(a)
    # mask runs over all 2^n splits: bit i of mask = 1 means a[i] goes to group A
    for mask in range(1 << n):
        group_a = 0
        for i in range(n):
            if (mask >> i) & 1:
                group_a += a[i]
        if 2 * group_a == total:      # group B holds the rest, total - group_a, so both are equal
            print("Yes")
            return
    print("No")                       # no split worked


main()
