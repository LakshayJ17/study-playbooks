import sys

MOD = 10**9 + 7


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = []
    for r in range(R):
        start = 2 + r * C
        grid.append([int(x) for x in data[start:start + C]])

    # dp[r][c] = number of paths from the start (0, 0) to cell (r, c), modulo MOD
    dp = [[0] * C for _ in range(R)]
    for r in range(R):                # top row first, so the row above is always ready
        for c in range(C):            # left to right, so the cell on the left is ready
            if grid[r][c] == 1:
                dp[r][c] = 0          # blocked: no path can stand here
            elif r == 0 and c == 0:
                dp[r][c] = 1          # the start: exactly one way to be here
            else:
                up = dp[r - 1][c] if r > 0 else 0      # paths that arrive from above
                left = dp[r][c - 1] if c > 0 else 0    # paths that arrive from the left
                dp[r][c] = (up + left) % MOD

    print(dp[R - 1][C - 1])


main()
