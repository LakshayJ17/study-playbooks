import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    vals = list(map(int, data[2:2 + r * c]))
    mat = [vals[i * c:(i + 1) * c] for i in range(r)]

    dr = [0, 1, 0, -1]             # the four directions in turning order: right, down, left, up
    dc = [1, 0, -1, 0]
    seen = [[False] * c for _ in range(r)]
    i, j, d = 0, 0, 0              # current cell and current direction (0 = right)
    out = []
    for _ in range(r * c):         # every cell is printed exactly once
        out.append(mat[i][j])
        seen[i][j] = True
        ni, nj = i + dr[d], j + dc[d]                          # the next cell straight ahead
        if not (0 <= ni < r and 0 <= nj < c) or seen[ni][nj]:  # a wall or a printed cell: turn right
            d = (d + 1) % 4
            ni, nj = i + dr[d], j + dc[d]
        i, j = ni, nj

    print(' '.join(map(str, out)))


main()
