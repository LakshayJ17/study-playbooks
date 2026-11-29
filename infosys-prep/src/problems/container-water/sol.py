import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    L, R = 0, n - 1           # one pointer at each end: the widest container first
    best = 0
    while L < R:
        width = R - L
        height = min(h[L], h[R])      # water stops at the shorter pole
        best = max(best, height * width)
        if h[L] < h[R]:
            L += 1            # the left pole is shorter: it can never do better, drop it
        else:
            R -= 1            # the right pole is shorter (or equal): drop it

    print(best)


main()
