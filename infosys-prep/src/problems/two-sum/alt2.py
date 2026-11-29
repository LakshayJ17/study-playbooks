import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = sorted(map(int, data[2:2 + n]))   # sort first: small numbers on the left, big ones on the right

    pairs = 0
    lo, hi = 0, n - 1
    while lo < hi:
        total = a[lo] + a[hi]
        if total < k:
            lo += 1                       # too small: only a bigger left card can help
        elif total > k:
            hi -= 1                       # too big: only a smaller right card can help
        elif a[lo] == a[hi]:
            m = hi - lo + 1               # every card from lo to hi shows the same number (k / 2)
            pairs += m * (m - 1) // 2     # any two of these m cards make a pair
            break
        else:
            # count the run of equal numbers at each end: every left copy pairs with every right copy
            left_run = 1
            while a[lo + left_run] == a[lo]:
                left_run += 1
            right_run = 1
            while a[hi - right_run] == a[hi]:
                right_run += 1
            pairs += left_run * right_run
            lo += left_run
            hi -= right_run

    print(pairs)


main()
