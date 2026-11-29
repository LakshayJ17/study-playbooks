import sys
import random


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    target = n - k                   # in sorted order (smallest first) the answer would sit at place target
    lo, hi = 0, n - 1                # the answer is somewhere in a[lo..hi]
    while True:
        pivot = a[random.randint(lo, hi)]
        # split a[lo..hi] into three parts: < pivot (lo..lt-1), == pivot (lt..gt), > pivot (gt+1..hi)
        lt, i, gt = lo, lo, hi
        while i <= gt:
            if a[i] < pivot:
                a[lt], a[i] = a[i], a[lt]
                lt += 1
                i += 1
            elif a[i] > pivot:
                a[i], a[gt] = a[gt], a[i]
                gt -= 1
            else:
                i += 1
        if target < lt:              # the answer is among the smaller numbers
            hi = lt - 1
        elif target > gt:            # the answer is among the bigger numbers
            lo = gt + 1
        else:                        # place target holds a copy of the pivot
            print(pivot)
            return


main()
