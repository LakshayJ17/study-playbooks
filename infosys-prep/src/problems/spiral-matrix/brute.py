# Brute force: print the top row, turn the rest a quarter turn anticlockwise, repeat
import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    vals = list(map(int, data[2:2 + r * c]))
    mat = [vals[i * c:(i + 1) * c] for i in range(r)]    # row i of the matrix

    out = []
    while mat:
        out += mat.pop(0)                        # print the top row and throw it away
        rows = len(mat)
        cols = len(mat[0]) if rows else 0
        turned = []                              # the rest, turned anticlockwise
        for j in range(cols - 1, -1, -1):        # the right column becomes the new top row
            turned.append([mat[i][j] for i in range(rows)])
        mat = turned

    print(' '.join(map(str, out)))


main()
