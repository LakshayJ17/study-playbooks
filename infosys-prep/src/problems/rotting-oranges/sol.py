import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = []
    for r in range(R):
        start = 2 + r * C
        grid.append([int(x) for x in data[start:start + C]])

    dr = [-1, 1, 0, 0]   # up, down, left, right
    dc = [0, 0, -1, 1]

    # every rotten orange goes into the queue first: they all start at minute 0
    queue = deque()
    fresh = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while queue and fresh > 0:
        minutes += 1                     # one more minute passes
        # spread only from the oranges that were rotten when this minute began
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for k in range(4):
                nr, nc = r + dr[k], c + dc[k]
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                    grid[nr][nc] = 2     # rots now; marked at once, so added once
                    fresh -= 1
                    queue.append((nr, nc))

    if fresh > 0:
        print(-1)                        # some fresh orange can never be reached
    else:
        print(minutes)


main()
