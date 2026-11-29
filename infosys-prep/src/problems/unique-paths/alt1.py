import sys

MOD = 10**9 + 7


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = []
    for r in range(R):
        start = 2 + r * C
        grid.append([int(x) for x in data[start:start + C]])
    sys.setrecursionlimit(10000)      # the calls go at most R + C = 1000 deep

    # memo[r][c] = number of paths from cell (r, c) to the end; -1 = not worked out yet
    memo = [[-1] * C for _ in range(R)]

    def ways(r, c):
        if r >= R or c >= C or grid[r][c] == 1:
            return 0                  # off the grid or blocked: no path from here
        if r == R - 1 and c == C - 1:
            return 1                  # standing on the end: one path (stop here)
        if memo[r][c] != -1:
            return memo[r][c]         # asked before: reuse the saved answer
        memo[r][c] = (ways(r + 1, c) + ways(r, c + 1)) % MOD   # step down, or step right
        return memo[r][c]

    print(ways(0, 0))


main()
