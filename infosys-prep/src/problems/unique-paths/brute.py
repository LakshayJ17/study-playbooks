# Brute force: walk every path one by one (down or right) and count those that reach the end
import sys

MOD = 10**9 + 7


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = []
    for r in range(R):
        start = 2 + r * C
        grid.append([int(x) for x in data[start:start + C]])

    def walk(r, c):
        # the number of paths from (r, c) to the end
        if r >= R or c >= C or grid[r][c] == 1:
            return 0                              # off the grid or blocked: a dead end
        if r == R - 1 and c == C - 1:
            return 1                              # reached the end: one path
        return walk(r + 1, c) + walk(r, c + 1)    # try a step down, then a step right

    print(walk(0, 0) % MOD)


main()
