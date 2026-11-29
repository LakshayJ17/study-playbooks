import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    L, R = 0, n - 1
    left_max = right_max = 0   # tallest wall seen so far from each side
    water = 0
    while L < R:
        if h[L] < h[R]:
            # the right side has a taller wall, so the left side decides the level at L
            left_max = max(left_max, h[L])
            water += left_max - h[L]
            L += 1
        else:
            # the left side is at least as tall, so the right side decides the level at R
            right_max = max(right_max, h[R])
            water += right_max - h[R]
            R -= 1

    print(water)


main()
