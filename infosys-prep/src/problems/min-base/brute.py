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
    base = 2
    while not all_same(m, base):   # try every base in order: the first that works is the smallest
        base += 1
    print(base)                    # it always stops: base m - 1 writes m as "11"


main()
