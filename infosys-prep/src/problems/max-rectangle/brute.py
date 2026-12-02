import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    grid = [[int(x) for x in data[2 + r * C: 2 + (r + 1) * C]] for r in range(R)]
    best = 0
    # try every rectangle: top row r1, bottom row r2, left column c1, right column c2
    for r1 in range(R):
        for r2 in range(r1, R):
            for c1 in range(C):
                for c2 in range(c1, C):
                    all_ones = True
                    for r in range(r1, r2 + 1):          # check every cell inside it
                        for c in range(c1, c2 + 1):
                            if grid[r][c] == 0:
                                all_ones = False
                    if all_ones:
                        best = max(best, (r2 - r1 + 1) * (c2 - c1 + 1))
    print(best)


main()
