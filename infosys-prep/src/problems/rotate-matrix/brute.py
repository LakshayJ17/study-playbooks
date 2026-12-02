# Brute force: fill a second grid, putting each number straight into its new place
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    vals = list(map(int, data[1:1 + n * n]))
    mat = [vals[i * n:(i + 1) * n] for i in range(n)]    # row i of the matrix

    rot = [[0] * n for _ in range(n)]                    # the second n x n grid
    for i in range(n):
        for j in range(n):
            rot[j][n - 1 - i] = mat[i][j]                # row i, column j -> row j, column n-1-i

    print('\n'.join(' '.join(map(str, row)) for row in rot))


main()
