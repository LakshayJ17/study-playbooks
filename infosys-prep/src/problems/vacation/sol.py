import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    days = list(map(int, data[3:3 + m]))

    # busy days, sorted, each day only once
    busy = sorted(set(days))

    # we can cancel every obligation: the whole range is free
    if k >= len(busy):
        print(n)
        return

    # fences: day 0 and day n+1 act like walls at both ends
    fence = [0] + busy + [n + 1]

    best = 0
    # cancelling the k obligations between fence[i] and fence[i+k+1]
    for i in range(len(fence) - k - 1):
        free = fence[i + k + 1] - fence[i] - 1   # days strictly between the two walls
        best = max(best, free)

    print(best)


main()
