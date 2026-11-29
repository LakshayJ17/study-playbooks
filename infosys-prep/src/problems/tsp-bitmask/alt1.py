import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cost = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]   # cost[i][j] = travel from city i to city j

    full = (1 << n) - 1
    # memo[mask][i] = cheapest way to FINISH: standing at i with the cities in mask visited,
    #                 visit every other city and return to city 0; -1 = not worked out yet
    memo = [[-1] * n for _ in range(1 << n)]

    def finish(mask, i):
        if mask == full:
            return cost[i][0]                 # everything visited: just go home
        if memo[mask][i] != -1:
            return memo[mask][i]              # asked before: reuse the saved answer
        best = 10**18
        for j in range(n):
            if not mask & (1 << j):           # try each unvisited city as the next stop
                best = min(best, cost[i][j] + finish(mask | (1 << j), j))
        memo[mask][i] = best
        return best

    print(finish(1, 0))                       # start at city 0 with only city 0 visited


main()
