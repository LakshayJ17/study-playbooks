import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    meetings = []
    for i in range(n):
        start, end = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        meetings.append((start, end))

    # the meeting that ends first frees the room soonest, so sort by end time
    meetings.sort(key=lambda m: (m[1], m[0]))

    count = 0
    last_end = float('-inf')                # nothing taken yet, so any meeting fits
    for start, end in meetings:
        if start >= last_end:               # fits after the last meeting
            count += 1
            last_end = end
    print(count)


main()
