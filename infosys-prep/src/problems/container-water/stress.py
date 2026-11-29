"""Stress test for container-water: largest min(h[i], h[j]) * (j - i) over all pairs i < j."""


def gen(rng):
    n = rng.randint(2, 9)
    top = rng.choice([0, 3, 10, 10**9])
    h = [rng.randint(0, top) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, h))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, h = nums[0], nums[1:]
    return str(max(min(h[i], h[j]) * (j - i) for i in range(n) for j in range(i + 1, n)))


def big(rng):
    n = 100000
    h = [rng.randint(0, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, h))}\n"
