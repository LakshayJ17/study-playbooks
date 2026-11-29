"""Stress test for rotated-search: index of target in a rotated sorted list of different numbers, or -1."""


def gen(rng):
    n = rng.randint(1, 9)
    if rng.random() < 0.2:
        vals = sorted(rng.sample([-10**9, 10**9, -1, 0, 1, 5, 999999999, -999999999, 42], n))
    else:
        vals = sorted(rng.sample(range(-30, 31), n))
    cut = rng.randint(0, n - 1)                                       # cut = 0 means not turned at all
    a = vals[cut:] + vals[:cut]
    if rng.random() < 0.7:
        target = rng.choice(a)
    else:
        target = rng.choice([rng.randint(-31, 31), -10**9, 10**9])
    return f"{n} {target}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, target, a = nums[0], nums[1], nums[2:]
    return str(a.index(target) if target in a else -1)


def big(rng):
    n = 100000
    vals = sorted(rng.sample(range(-10**9, 10**9 + 1), n))
    cut = rng.randint(0, n - 1)
    a = vals[cut:] + vals[:cut]
    return f"{n} {a[rng.randrange(n)]}\n{' '.join(map(str, a))}\n"
