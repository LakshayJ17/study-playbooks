import sys


def find_pair(intervals):
    # return the places i, j of two bookings that overlap or touch, or None
    for i in range(len(intervals)):
        for j in range(i + 1, len(intervals)):
            a, b = intervals[i], intervals[j]
            if a[0] <= b[1] and b[0] <= a[1]:
                return i, j
    return None


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    intervals = []
    for i in range(n):
        s, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        intervals.append([s, e])

    while True:                      # keep joining pairs until no pair joins
        pair = find_pair(intervals)
        if pair is None:
            break
        i, j = pair
        a, b = intervals[i], intervals[j]
        intervals[i] = [min(a[0], b[0]), max(a[1], b[1])]   # one bigger booking covers both
        intervals.pop(j)

    intervals.sort()                 # print the blocks in order of start time
    out = [f"{s} {e}" for s, e in intervals]
    print("\n".join(out))


main()
