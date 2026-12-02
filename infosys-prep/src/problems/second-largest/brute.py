# Brute force: sort, then walk back from the end past every copy of the largest
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    a.sort()                           # smallest first, so the largest is at the end
    first = a[n - 1]                   # the largest value
    i = n - 1
    while i >= 0 and a[i] == first:    # walk back past every copy of the largest
        i -= 1
    second = a[i] if i >= 0 else -1    # fell off the start: every number equals first

    print(second)


main()
