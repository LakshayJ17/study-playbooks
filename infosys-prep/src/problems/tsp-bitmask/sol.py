import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cost = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]   # cost[i][j] = travel from city i to city j

    INF = 10**18
    full = (1 << n) - 1               # the mask with every city visited
    # dp[mask][i] = cheapest way to start at city 0, visit exactly the cities in mask, and stand at city i
    dp = [[INF] * n for _ in range(1 << n)]
    dp[1][0] = 0                      # only city 0 visited (mask 1 = bit 0), standing on it
    for mask in range(1, 1 << n):     # every next mask is bigger, so it is filled later
        if not mask & 1:
            continue                  # every route starts at city 0, so bit 0 must be set
        for i in range(n):
            cur = dp[mask][i]
            if cur == INF:
                continue              # we can never stand at i with exactly these cities visited
            for j in range(n):
                if mask & (1 << j):
                    continue          # j is already visited
                nxt = mask | (1 << j)               # visit j next
                if cur + cost[i][j] < dp[nxt][j]:
                    dp[nxt][j] = cur + cost[i][j]

    # all cities visited, standing at some city i: add the trip home to city 0
    best = min(dp[full][i] + cost[i][0] for i in range(n))
    print(best)


main()
