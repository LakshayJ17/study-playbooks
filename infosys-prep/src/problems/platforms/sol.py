n = int(input())                                      # n = how many trains
arrivals = sorted(map(int, input().split()))          # arrival times, sorted
departures = sorted(map(int, input().split()))        # departure times, sorted separately

i = 0                    # i = position of the next arrival to handle
j = 0                    # j = position of the next departure to handle
platforms = 0            # trains standing at the station right now
best = 0                 # the most platforms needed at any moment so far
while i < n:
    if arrivals[i] <= departures[j]:    # the next event is an arrival (on a tie, the arrival goes first)
        platforms += 1
        i += 1
        best = max(best, platforms)
    else:                               # the next event is a departure: one platform becomes free
        platforms -= 1
        j += 1

print(best)
