# Another way: take the trains in order of arrival and keep a min-heap of the departure times of the trains still at the station.
import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    arr = list(map(int, data[1:1 + n]))
    dep = list(map(int, data[1 + n:1 + 2 * n]))

    trains = sorted(zip(arr, dep))    # (arrival, departure) pairs, earliest arrival first
    busy = []                         # min-heap: departure times of the trains standing at the station
    best = 0
    for a, d in trains:
        # trains that left BEFORE this one arrives free their platforms (a tie still needs a platform)
        while busy and busy[0] < a:
            heapq.heappop(busy)
        heapq.heappush(busy, d)       # this train takes a platform
        best = max(best, len(busy))   # len(busy) = trains at the station right now

    print(best)


main()
