"""Stress test for rotate-matrix: rotate an n x n matrix 90 degrees clockwise and print it."""


def gen(rng):
    n = rng.randint(1, 7)
    lo, hi = rng.choice([(1, 9), (-5, 5), (-10**9, 10**9), (3, 3)])
    rows = [' '.join(str(rng.randint(lo, hi)) for _ in range(n)) for _ in range(n)]
    return f"{n}\n" + '\n'.join(rows) + '\n'


def brute(inp):
    nums = list(map(int, inp.split()))
    n, vals = nums[0], nums[1:]
    mat = [vals[i * n:(i + 1) * n] for i in range(n)]
    # a fresh matrix: the number in row i, column j moves to row j, column n-1-i
    rot = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            rot[j][n - 1 - i] = mat[i][j]
    return '\n'.join(' '.join(map(str, row)) for row in rot)


def big(rng):
    n = 500
    rows = [' '.join(str(rng.randint(-10**9, 10**9)) for _ in range(n)) for _ in range(n)]
    return f"{n}\n" + '\n'.join(rows) + '\n'
