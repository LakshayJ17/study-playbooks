import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = data[2:2 + R]

    dr = [-1, 1, 0, 0]   # up, down, left, right
    dc = [0, 0, -1, 1]

    # every land cell starts with its own label r * C + c; water gets -1
    label = [[r * C + c if grid[r][c] == '1' else -1 for c in range(C)] for r in range(R)]

    changed = True
    while changed:                       # repeat whole passes until nothing changes
        changed = False
        for r in range(R):
            for c in range(C):
                if label[r][c] == -1:
                    continue
                for k in range(4):       # take the smallest label of a land neighbour
                    nr, nc = r + dr[k], c + dc[k]
                    if 0 <= nr < R and 0 <= nc < C and label[nr][nc] != -1 and label[nr][nc] < label[r][c]:
                        label[r][c] = label[nr][nc]
                        changed = True

    # now every island shares one label: count the different labels
    labels = set()
    for r in range(R):
        for c in range(C):
            if label[r][c] != -1:
                labels.add(label[r][c])
    islands = len(labels)
    print(islands)


main()
