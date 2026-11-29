"""Stress test for merge-intervals: join bookings that overlap or touch, print the blocks in order."""


def gen(rng):
    n = rng.randint(1, 8)
    hi = rng.choice([3, 10, 20])
    rows = []
    for _ in range(n):
        s = rng.randint(0, hi)
        e = rng.randint(s, min(hi, s + rng.choice([0, 1, 3, 6])))
        rows.append(f"{s} {e}")
    return f"{n}\n" + "\n".join(rows) + "\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n = nums[0]
    iv = [(nums[1 + 2 * i], nums[2 + 2 * i]) for i in range(n)]
    # colour the time line: point t is covered if some booking has s <= t <= e.
    # Half-points t + 0.5 tell whether the hall stays busy between t and t + 1.
    top = max(e for _, e in iv)
    point = [any(s <= t <= e for s, e in iv) for t in range(top + 1)]
    between = [any(s <= t and t + 1 <= e for s, e in iv) for t in range(top + 1)]
    blocks, t = [], 0
    while t <= top:
        if point[t]:
            start = t
            while t < top and between[t]:
                t += 1
            blocks.append(f"{start} {t}")
        t += 1
    return "\n".join(blocks)


def big(rng):
    n = 100000
    rows = []
    for _ in range(n):
        s = rng.randint(0, 10**9)
        e = min(10**9, s + rng.randint(0, 20000))
        rows.append(f"{s} {e}")
    return f"{n}\n" + "\n".join(rows) + "\n"
