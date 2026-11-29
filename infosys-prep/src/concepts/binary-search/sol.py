import sys


def lower_bound(a, x):
    """First index i with a[i] >= x, or len(a) if there is none."""
    lo, hi = 0, len(a) - 1
    ans = len(a)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] >= x:
            ans = mid          # mid could be the answer; look further left
            hi = mid - 1
        else:
            lo = mid + 1       # a[mid] too small, and so is everything left of it
    return ans


def int_sqrt(m):
    """Largest v with v * v <= m: binary search on the answer."""
    lo, hi = 0, min(m, 10**9)  # sqrt(10^18) = 10^9, so the answer is never bigger
    ans = 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if mid * mid <= m:     # "yes": mid works, try a bigger one
            ans = mid
            lo = mid + 1
        else:                  # "no": mid is too big
            hi = mid - 1
    return ans


def main():
    data = sys.stdin.read().split()
    n, x = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    m = int(data[2 + n])
    print(lower_bound(a, x))
    print(int_sqrt(m))


main()
