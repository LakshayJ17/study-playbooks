import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    lo, hi = 0, n - 1
    ans = -1                       # stays -1 if the target is not in the list
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            ans = mid
            break
        if a[lo] <= a[mid]:
            # the left half a[lo..mid] has no drop, so it is sorted
            if a[lo] <= target < a[mid]:
                hi = mid - 1       # target sits inside the sorted left half
            else:
                lo = mid + 1       # target cannot be there, so search the right half
        else:
            # the drop is in the left half, so the right half a[mid..hi] is sorted
            if a[mid] < target <= a[hi]:
                lo = mid + 1       # target sits inside the sorted right half
            else:
                hi = mid - 1       # target cannot be there, so search the left half

    print(ans)


main()
