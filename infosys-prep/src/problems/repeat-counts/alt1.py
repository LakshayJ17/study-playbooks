# Another way: sort the numbers so equal values sit side by side, then measure each run of equal values.
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = sorted(map(int, data[1:1 + n]))   # 1 2 2 3 3 3: each value now forms one run

    repeated = 0   # different values that appear 2+ times
    once = 0       # values that appear exactly once
    i = 0
    while i < n:
        j = i
        while j < n and a[j] == a[i]:     # walk to the end of this run
            j += 1
        if j - i > 1:                     # the run has j - i copies of a[i]
            repeated += 1
        else:
            once += 1
        i = j                             # the next run starts where this one ended

    print(repeated, once)


main()
