import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    vals = list(map(int, data[2:2 + r * c]))
    mat = [vals[i * c:(i + 1) * c] for i in range(r)]    # row i of the matrix

    top, bottom = 0, r - 1         # the first and last row not printed yet
    left, right = 0, c - 1         # the first and last column not printed yet
    out = []
    while top <= bottom and left <= right:
        for j in range(left, right + 1):          # 1. top row, left to right
            out.append(mat[top][j])
        top += 1                                  # that row is done
        for i in range(top, bottom + 1):          # 2. right column, top to bottom
            out.append(mat[i][right])
        right -= 1                                # that column is done
        if top <= bottom:                         # 3. bottom row, right to left (only if a row is left)
            for j in range(right, left - 1, -1):
                out.append(mat[bottom][j])
            bottom -= 1
        if left <= right:                         # 4. left column, bottom to top (only if a column is left)
            for i in range(bottom, top - 1, -1):
                out.append(mat[i][left])
            left += 1

    print(' '.join(map(str, out)))


main()
