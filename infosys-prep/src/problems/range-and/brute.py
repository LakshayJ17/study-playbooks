# Brute force: AND together every number from L to R, one by one
import sys


def main():
    data = sys.stdin.read().split()
    L, R = int(data[0]), int(data[1])

    ans = L
    x = L + 1
    while x <= R and ans != 0:    # once ans is 0, AND can never switch a bit back on
        ans &= x
        x += 1

    print(ans)


main()
