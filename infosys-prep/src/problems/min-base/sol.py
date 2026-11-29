import sys


def all_same(m, base):
    """True if every digit of m written in this base is the same."""
    last = m % base
    while m > 0:
        if m % base != last:
            return False
        m //= base
    return True


def main():
    m = int(sys.stdin.read().split()[0])

    # tiny cases: one digit only
    if m == 1:
        print(2)       # "1" in base 2
        return
    if m == 2:
        print(3)       # "2" in base 3 (base 2 gives "10")
        return

    # Part 1: small bases. If base*base <= m, m has 3 or more digits, so just check.
    base = 2
    while base * base <= m:
        if all_same(m, base):
            print(base)
            return
        base += 1

    # Part 2: bigger bases give at most 2 digits "dd", meaning m = d*base + d = d*(base+1).
    # so base + 1 must be m / d for some divisor d, with digit d < base.
    best = m - 1                   # always works: m = "11" in base m-1
    d = 1
    while d * d <= m:
        if m % d == 0:
            b = m // d - 1
            if b > d:              # a digit must be smaller than the base
                best = min(best, b)
        d += 1

    print(best)


main()
