"""Stress test for repeat-counts: (values seen 2+ times, values seen exactly once)."""


def gen(rng):
    n = rng.randint(1, 10)
    pool = rng.choice([[0, 1, 2], [-10**9, 10**9, 0], list(range(-4, 5)), [7]])
    a = [rng.choice(pool) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    seen = []
    repeated = once = 0
    for x in a:
        if x in seen:
            continue
        seen.append(x)
        if a.count(x) > 1:
            repeated += 1
        else:
            once += 1
    return f"{repeated} {once}"


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n // 2)]
    a += [rng.choice(a) for _ in range(n - len(a))]                   # about half the values repeat
    rng.shuffle(a)
    return f"{n}\n{' '.join(map(str, a))}\n"
