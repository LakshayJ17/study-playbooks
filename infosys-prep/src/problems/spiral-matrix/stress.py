"""Stress test for spiral-matrix: print an r x c matrix in clockwise spiral order from the top-left corner."""


def gen(rng):
    r, c = rng.randint(1, 6), rng.randint(1, 6)
    lo, hi = rng.choice([(1, 9), (-5, 5), (-10**9, 10**9), (4, 4)])
    rows = [' '.join(str(rng.randint(lo, hi)) for _ in range(c)) for _ in range(r)]
    return f"{r} {c}\n" + '\n'.join(rows) + '\n'


def brute(inp):
    nums = list(map(int, inp.split()))
    r, c, vals = nums[0], nums[1], nums[2:]
    m = [vals[i * c:(i + 1) * c] for i in range(r)]
    out = []
    # peel: take the top row, then turn what is left a quarter turn anticlockwise, so its right column becomes the top row
    while m:
        out += m.pop(0)
        m = [list(row) for row in zip(*m)][::-1]
    return ' '.join(map(str, out))


def big(rng):
    r = c = 500
    rows = [' '.join(str(rng.randint(-10**9, 10**9)) for _ in range(c)) for _ in range(r)]
    return f"{r} {c}\n" + '\n'.join(rows) + '\n'
