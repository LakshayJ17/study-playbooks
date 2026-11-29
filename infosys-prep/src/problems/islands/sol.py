import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = [list(row) for row in data[2:2 + R]]

    dr = [-1, 1, 0, 0]   # up, down, left, right
    dc = [0, 0, -1, 1]
    islands = 0

    for r in range(R):
        for c in range(C):
            if grid[r][c] != '1':
                continue
            islands += 1             # new, unvisited land: a new island
            grid[r][c] = '0'         # sink it so we never count it again
            queue = deque([(r, c)])
            while queue:
                cr, cc = queue.popleft()   # the cell we take out of the queue
                for k in range(4):
                    nr, nc = cr + dr[k], cc + dc[k]
                    if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == '1':
                        grid[nr][nc] = '0'   # mark when adding, not when removing
                        queue.append((nr, nc))

    print(islands)


main()
