# Brute force: for each train, count the trains standing at the station when it arrives
n = int(input())                                      # n = how many trains
arrivals = list(map(int, input().split()))
departures = list(map(int, input().split()))

best = 0
for i in range(n):                    # look at the moment train i arrives
    platforms = 0
    for j in range(n):                # is train j at the station at that moment?
        if arrivals[j] <= arrivals[i] <= departures[j]:
            platforms += 1
    best = max(best, platforms)       # the busiest arrival moment so far

print(best)
