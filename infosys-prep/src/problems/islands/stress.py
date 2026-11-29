"""Stress test for islands: count groups of land cells joined up, down, left or right."""


def gen(rng):
    R, C = rng.randint(1, 6), rng.randint(1, 6)
    kind = rng.randint(0, 5)
    if kind == 0:
        p = 0.0          # all water
    elif kind == 1:
        p = 1.0          # all land
    else:
        p = rng.random()
    rows = [''.join('1' if rng.random() < p else '0' for _ in range(C)) for _ in range(R)]
    return f"{R} {C}\n" + '\n'.join(rows) + '\n'


def brute(inp):
    # give every land cell its own label, then let labels flow to neighbours until nothing changes
    data = inp.split()
    R, C = int(data[0]), int(data[1])
    grid = data[2:2 + R]
    label = {(r, c): r * C + c for r in range(R) for c in range(C) if grid[r][c] == '1'}
    changed = True
    while changed:
        changed = False
        for (r, c) in label:
            for nb in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if nb in label and label[nb] < label[(r, c)]:
                    label[(r, c)] = label[nb]
                    changed = True
    return str(len(set(label.values())))


def big(rng):
    R = C = 1000
    rows = [''.join('1' if rng.random() < 0.6 else '0' for _ in range(C)) for _ in range(R)]
    return f"{R} {C}\n" + '\n'.join(rows) + '\n'
