# Brute force: try every order of the cities 1 to n - 1, starting and ending at city 0
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cost = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]   # cost[i][j] = travel from city i to city j

    visited = [False] * n
    visited[0] = True                 # the trip starts at city 0
    best = [float('inf')]

    def go(i, count, total):
        # standing at city i, `count` cities visited so far, `total` spent so far
        if count == n:
            best[0] = min(best[0], total + cost[i][0])   # every city visited: go home
            return
        for j in range(n):            # try every unvisited city as the next stop
            if not visited[j]:
                visited[j] = True
                go(j, count + 1, total + cost[i][j])
                visited[j] = False    # undo, so the next choice starts fresh

    go(0, 1, 0)
    print(best[0])


main()
