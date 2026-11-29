import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    # find the first index whose value is >= target (the "lower bound");
    # hi = n stands for "after the last number"
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < target:
            lo = mid + 1             # a[mid] is too small, so the boundary is to the right
        else:
            hi = mid                 # a[mid] >= target: mid itself may be the first one

    # lo == hi is the boundary; it is the answer only if the target really sits there
    print(lo if lo < n and a[lo] == target else -1)


main()
