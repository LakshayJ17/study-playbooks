import sys


def main():
    data = sys.stdin.read().split()
    L, R = int(data[0]), int(data[1])

    shift = 0
    # chop the last bit off both numbers until they become equal
    while L < R:
        L >>= 1
        R >>= 1
        shift += 1

    # what is left is the common prefix; pad it back with zeros
    print(L << shift)


main()
