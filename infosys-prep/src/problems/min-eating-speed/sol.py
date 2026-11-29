import sys


def hours_needed(pages, k):
    # one chapter at a time: a chapter of p pages takes p / k hours, rounded up
    total = 0
    for p in pages:
        total += (p + k - 1) // k
    return total


def main():
    data = sys.stdin.read().split()
    n, H = int(data[0]), int(data[1])
    pages = list(map(int, data[2:2 + n]))

    lo, hi = 1, max(pages)        # speed max(pages) always works: 1 hour per chapter
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        if hours_needed(pages, mid) <= H:
            ans = mid             # mid is fast enough; try a slower speed
            hi = mid - 1
        else:
            lo = mid + 1          # too slow; every slower speed fails too

    print(ans)


main()
