import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # pass 1: find the largest value
    first = -1
    for x in a:
        if x > first:
            first = x

    # pass 2: the largest value that is strictly smaller than first
    second = -1
    for x in a:
        if x < first and x > second:
            second = x

    print(second)


main()
