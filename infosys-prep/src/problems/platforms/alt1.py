# Another way: take the trains in order of arrival, and keep a min-heap of the
# departure times of the trains still at the station (a min-heap always gives back its smallest value first).
import heapq

n = int(input())                                      # n = how many trains
arrivals = list(map(int, input().split()))
departures = list(map(int, input().split()))

trains = sorted(zip(arrivals, departures))    # (arrival, departure) pairs, earliest arrival first
busy = []                                     # departure times of the trains standing at the station
best = 0
for arrive, leave in trains:
    # trains that left BEFORE this one arrives free their platforms (a tie still needs a platform)
    while busy and busy[0] < arrive:
        heapq.heappop(busy)
    heapq.heappush(busy, leave)               # this train takes a platform
    best = max(best, len(busy))               # len(busy) = trains at the station right now

print(best)
