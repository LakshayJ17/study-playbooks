import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    carry = 0     # net bottles the houses so far still need (+) or have extra (-)
    work = 0
    for x in a:
        carry += x
        work += abs(carry)   # this many bottles must cross the gap to the right

    print(work)


main()
