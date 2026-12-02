n = int(input())                              # n = how many cities
cost = []                                     # cost[i][j] = travel from city i to city j
for i in range(n):
    cost.append(list(map(int, input().split())))

INF = 10**18                      # a huge number that means "not reached yet"
full = (1 << n) - 1               # the mask with every city visited (n ones in binary)
# cheapest[mask][i] = cheapest way to start at city 0, visit exactly the cities in mask, and stand at city i
cheapest = [[INF] * n for mask in range(1 << n)]
cheapest[1][0] = 0                # only city 0 visited (mask 1 = bit 0), standing on it
for mask in range(1, 1 << n):     # every next mask is bigger, so it is filled later
    if not mask & 1:
        continue                  # every trip starts at city 0, so bit 0 must be set
    for i in range(n):
        spent = cheapest[mask][i]
        if spent == INF:
            continue              # we can never stand at city i with exactly these cities visited
        for j in range(n):
            if mask & (1 << j):
                continue          # city j is already visited
            next_mask = mask | (1 << j)              # the same cities, plus city j
            if spent + cost[i][j] < cheapest[next_mask][j]:
                cheapest[next_mask][j] = spent + cost[i][j]

# all cities visited, standing at some city i: add the trip home to city 0
best = INF
for i in range(n):
    best = min(best, cheapest[full][i] + cost[i][0])
print(best)
