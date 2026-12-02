# Brute force: try every order of the cities 1 to n - 1, starting and ending at city 0
n = int(input())                              # n = how many cities
cost = []                                     # cost[i][j] = travel from city i to city j
for i in range(n):
    cost.append(list(map(int, input().split())))

visited = [False] * n
visited[0] = True                 # the trip starts at city 0


def tour(i, count, total):
    # standing at city i, `count` cities visited so far, `total` spent so far.
    # Returns the cheapest full round trip that continues from here.
    if count == n:
        return total + cost[i][0]     # every city visited: go home
    best = 10**18
    for j in range(n):                # try every unvisited city j as the next stop
        if not visited[j]:
            visited[j] = True
            best = min(best, tour(j, count + 1, total + cost[i][j]))
            visited[j] = False        # undo, so the next choice starts fresh
    return best


print(tour(0, 1, 0))
