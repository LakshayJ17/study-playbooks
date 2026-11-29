import sys


def sort_count(a, temp, lo, hi):
    # sorts a[lo:hi] and returns the number of inversions inside it
    if hi - lo <= 1:
        return 0                          # 0 or 1 number: nothing can be out of order
    mid = (lo + hi) // 2
    inv = sort_count(a, temp, lo, mid) + sort_count(a, temp, mid, hi)   # pairs inside each half

    # merge the two sorted halves, and count the pairs that cross the middle
    i, j, k = lo, mid, lo
    while i < mid and j < hi:
        if a[i] <= a[j]:
            temp[k] = a[i]                # the left number is not bigger: no inversion here
            i += 1
        else:
            temp[k] = a[j]
            j += 1
            inv += mid - i                # a[j] is smaller than a[i] AND every number after it in the left half
        k += 1
    while i < mid:                        # copy what is left of the left half
        temp[k] = a[i]
        i += 1
        k += 1
    while j < hi:                         # copy what is left of the right half
        temp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi] = temp[lo:hi]                # a[lo:hi] is now sorted
    return inv


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    temp = [0] * n                        # one shared helper list for every merge
    print(sort_count(a, temp, 0, n))


main()
