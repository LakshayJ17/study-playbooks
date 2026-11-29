import sys
from collections import deque


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = data[2:2 + R]

    # find the start S and the end E
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 'S':
                sr, sc = r, c
            elif grid[r][c] == 'E':
                er, ec = r, c

    dist = [[-1] * C for _ in range(R)]   # -1 means "not visited yet"
    dist[sr][sc] = 0
    q = deque([(sr, sc)])
    dr = [-1, 1, 0, 0]                     # up, down, left, right
    dc = [0, 0, -1, 1]

    while q:
        r, c = q.popleft()                 # oldest cell first: that is what makes it BFS
        if r == er and c == ec:
            break                          # reached E with the fewest steps
        for k in range(4):
            nr, nc = r + dr[k], c + dc[k]
            # inside the grid, not a wall, not visited before
            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] != '#' and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1   # mark visited when we ADD it
                q.append((nr, nc))

    print(dist[er][ec])                    # still -1 if E was never reached


main()
