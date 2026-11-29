"""Stress test for jump-game: fewest jumps from place 0 to place n-1 (a jump from i lands on i+1 .. i+a[i]), or -1."""


def gen(rng):
    n = rng.randint(1, 10)
    hi = rng.choice([1, 2, 3, 5, 12])
    a = [rng.randint(0, hi) for _ in range(n)]
    if rng.random() < 0.2:
        a[rng.randrange(n)] = 0          # extra zeros make "stuck" cases common
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    INF = float('inf')
    best = [INF] * n                    # best[i] = fewest jumps to reach place i, tried in every way
    best[0] = 0
    for i in range(n):
        if best[i] == INF:
            continue
        for s in range(1, a[i] + 1):    # try every jump length from place i
            if i + s < n:
                best[i + s] = min(best[i + s], best[i] + 1)
    return str(best[n - 1] if best[n - 1] != INF else -1)


def big(rng):
    n = 100000
    a = [rng.randint(0, 3) for _ in range(n)]   # short jumps: the answer is a long count (or -1)
    a = [x if x else 1 for x in a]              # no zeros, so the end is reachable
    return f"{n}\n{' '.join(map(str, a))}\n"
