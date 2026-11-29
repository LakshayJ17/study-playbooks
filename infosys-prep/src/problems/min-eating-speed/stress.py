"""Stress test for min-eating-speed: smallest whole speed k with sum(ceil(p / k)) <= H."""


def gen(rng):
    n = rng.randint(1, 6)
    top = rng.choice([1, 5, 30])
    pages = [rng.randint(1, top) for _ in range(n)]
    H = rng.randint(n, n + rng.choice([0, 3, 20, 200]))
    return f"{n} {H}\n{' '.join(map(str, pages))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, H, pages = nums[0], nums[1], nums[2:]
    k = 1
    while sum(-(-p // k) for p in pages) > H:   # try speeds 1, 2, 3, ... until one fits
        k += 1
    return str(k)


def big(rng):
    n = 100000
    pages = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n} {rng.randint(n, 10**9)}\n{' '.join(map(str, pages))}\n"
