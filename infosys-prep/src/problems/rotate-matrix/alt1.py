import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    vals = list(map(int, data[1:1 + n * n]))
    mat = [vals[i * n:(i + 1) * n] for i in range(n)]

    # rotate ring by ring; in each ring, four cells trade places in one cycle
    for i in range(n // 2):                    # ring i starts i steps in from the edge
        for j in range(i, n - 1 - i):          # each cell of the ring's top side, except its last corner
            t = mat[i][j]                                  # save the top cell
            mat[i][j] = mat[n - 1 - j][i]                  # left   -> top
            mat[n - 1 - j][i] = mat[n - 1 - i][n - 1 - j]  # bottom -> left
            mat[n - 1 - i][n - 1 - j] = mat[j][n - 1 - i]  # right  -> bottom
            mat[j][n - 1 - i] = t                          # saved top -> right

    print('\n'.join(' '.join(map(str, row)) for row in mat))


main()
