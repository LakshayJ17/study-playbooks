# Another way: first find where the drop is (the smallest number) with one binary search, then do a plain binary search in the run that can hold the target.
import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    # search 1: start = index of the smallest number (the first number after the drop)
    lo, hi = 0, n - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] > a[hi]:
            lo = mid + 1           # the numbers go down after mid, so the drop is to the right
        else:
            hi = mid               # a[mid..hi] is sorted, so the smallest is at mid or to its left
    start = lo

    # the two sorted runs are a[start..n-1] and a[0..start-1]; pick the one that can hold the target
    if a[start] <= target <= a[n - 1]:
        lo, hi = start, n - 1
    else:
        lo, hi = 0, start - 1

    # search 2: plain binary search in that run
    ans = -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            ans = mid
            break
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1

    print(ans)


main()
