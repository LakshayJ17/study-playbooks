# Another way: times are HHMM numbers from 0 to 2359, so keep one box per time
# and do a running total (a "difference array").
n = int(input())                                      # n = how many trains
arrivals = list(map(int, input().split()))
departures = list(map(int, input().split()))

change = [0] * 2361               # change[time] = how much the number of trains goes up or down at that time
for i in range(n):
    change[arrivals[i]] += 1      # from its arrival time the train holds a platform
    change[departures[i] + 1] -= 1    # it still holds it at its departure time; the platform is free one minute later

platforms = 0
best = 0
for time in range(2360):          # walk the day from time 0 to 2359
    platforms += change[time]     # trains at the station at this time
    best = max(best, platforms)

print(best)
