import sys


def main():
    data = sys.stdin.read().split()
    n, m, h = int(data[0]), int(data[1]), int(data[2])
    villains = list(map(int, data[3:3 + n]))

    # total health of all heroes together
    hero_total = m * h

    # prefix[r] = total health of the first r villains (the ones that go when we remove r)
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + villains[i]

    # "r removals are enough" is false, false, ..., true, true: removing more never hurts.
    # binary search for the first r that is enough (r = n, remove everyone, always is)
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi) // 2
        if prefix[n] - prefix[mid] <= hero_total:   # villains left after mid removals fit
            hi = mid
        else:
            lo = mid + 1

    print(lo)


main()
