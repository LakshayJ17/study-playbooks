import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = data[2:2 + R]

    # cell (r, c) gets the number r * C + c; every cell starts as its own group
    parent = list(range(R * C))

    def find(x):                             # the leader of x's group
        while parent[x] != x:
            parent[x] = parent[parent[x]]    # skip a level, so later searches are shorter
            x = parent[x]
        return x

    islands = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] != '1':
                continue
            islands += 1                     # count this land cell as a new island for now
            # join it with the land above and on the left; both were scanned already
            for nr, nc in ((r - 1, c), (r, c - 1)):
                if nr >= 0 and nc >= 0 and grid[nr][nc] == '1':
                    a, b = find(r * C + c), find(nr * C + nc)
                    if a != b:               # two different islands touch here
                        parent[a] = b        # merge them into one group
                        islands -= 1

    print(islands)


main()
