import sys


def main():
    data = sys.stdin.read().split()
    n, S = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))     # positive numbers

    L = 0
    window_sum = 0
    best = 0
    for R in range(n):
        window_sum += a[R]                # expand: a[R] comes in
        while window_sum > S:             # too big: shrink from the left
            window_sum -= a[L]
            L += 1
        best = max(best, R - L + 1)       # window L..R is valid now
    print(best)


main()
