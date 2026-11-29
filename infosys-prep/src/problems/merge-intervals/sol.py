import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    intervals = []
    for i in range(n):
        s, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        intervals.append((s, e))

    intervals.sort()              # by start time (ties by end time)

    merged = []                   # each item is [start, end] of one busy block
    for s, e in intervals:
        if merged and s <= merged[-1][1]:
            # starts before (or exactly when) the last block ends: same block
            merged[-1][1] = max(merged[-1][1], e)   # max, because e may be inside already
        else:
            merged.append([s, e])  # a gap before s: start a new block

    out = [f"{s} {e}" for s, e in merged]
    print("\n".join(out))


main()
