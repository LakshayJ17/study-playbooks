import sys


def solve(a, lo, hi):
    """Best total of a block inside a[lo..hi]."""
    if lo == hi:
        return a[lo]
    mid = (lo + hi) // 2

    # best block that crosses the middle: best part ending at mid + best part starting at mid + 1
    s, left = 0, a[mid]
    for i in range(mid, lo - 1, -1):
        s += a[i]
        left = max(left, s)
    s, right = 0, a[mid + 1]
    for i in range(mid + 1, hi + 1):
        s += a[i]
        right = max(right, s)

    # the best block lies wholly in the left half, wholly in the right half, or crosses the middle
    return max(solve(a, lo, mid), solve(a, mid + 1, hi), left + right)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    print(solve(a, 0, n - 1))


main()
