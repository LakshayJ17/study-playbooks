import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    lo, hi = 0, n - 1
    ans = -1                     # stays -1 if the target never shows up
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            ans = mid            # found one, but an earlier one may exist
            hi = mid - 1         # so keep searching the left half
        elif a[mid] < target:
            lo = mid + 1         # target is to the right
        else:
            hi = mid - 1         # target is to the left

    print(ans)


main()
