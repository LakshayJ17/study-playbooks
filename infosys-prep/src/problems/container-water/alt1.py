import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    # pole indexes from the tallest pole to the shortest
    order = sorted(range(n), key=lambda i: h[i], reverse=True)

    leftmost = rightmost = order[0]   # the leftmost and rightmost poles seen so far
    best = 0
    for i in order[1:]:
        # every pole seen so far is at least as tall as pole i,
        # so with any of them the water stops at h[i]; the farthest one gives the most
        width = max(i - leftmost, rightmost - i)
        best = max(best, h[i] * width)
        leftmost = min(leftmost, i)
        rightmost = max(rightmost, i)

    print(best)


main()
