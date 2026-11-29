import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    first = -1     # the largest value so far (-1 = none yet; every number is at least 1)
    second = -1    # the largest value that is SMALLER than first (-1 = none yet)
    for x in a:
        if x > first:
            second = first     # the old largest becomes the runner-up
            first = x
        elif x < first and x > second:
            second = x         # not a new largest, but a better runner-up
        # x == first: another copy of the largest, it changes nothing

    print(second)


main()
