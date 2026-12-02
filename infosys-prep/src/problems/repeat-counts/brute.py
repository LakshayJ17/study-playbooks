# Brute force: for each new value, scan the whole list to count its copies
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    repeated = 0   # different values that appear 2+ times
    once = 0       # values that appear exactly once
    for i in range(n):
        x = a[i]
        seen_before = False
        for j in range(i):                # did x already appear to the left?
            if a[j] == x:
                seen_before = True
                break
        if seen_before:
            continue                      # this value was counted at its first copy
        c = 0
        for j in range(n):                # count every copy of x
            if a[j] == x:
                c += 1
        if c > 1:
            repeated += 1
        else:
            once += 1

    print(repeated, once)


main()
