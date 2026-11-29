import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    vals = list(map(int, data[1:1 + n * n]))
    mat = [vals[i * n:(i + 1) * n] for i in range(n)]    # row i of the matrix

    # step 1: transpose, so that row i becomes column i (swap across the main diagonal)
    for i in range(n):
        for j in range(i + 1, n):          # only cells right of the diagonal, so each pair is swapped once
            mat[i][j], mat[j][i] = mat[j][i], mat[i][j]

    # step 2: reverse every row (swap the left half with the right half)
    for i in range(n):
        for j in range(n // 2):
            mat[i][j], mat[i][n - 1 - j] = mat[i][n - 1 - j], mat[i][j]

    print('\n'.join(' '.join(map(str, row)) for row in mat))


main()
