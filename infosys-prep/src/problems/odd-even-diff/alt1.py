# Another way: one running total. Add at even positions, subtract at odd ones (the sign flips every step).
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    diff = 0     # even_sum - odd_sum, kept in one total
    sign = 1     # +1 at even positions (0, 2, 4, ...), -1 at odd positions (1, 3, 5, ...)
    for i in range(n):
        diff += sign * a[i]
        sign = -sign             # the next position has the other kind (even <-> odd)

    print(diff)


main()
