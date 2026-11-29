"""Stress test for trapping-rain: total water above every spot = min(tallest on the left, tallest on the right) - height."""


def gen(rng):
    n = rng.randint(1, 10)
    if rng.random() < 0.2:
        h = [rng.choice([0, 10**9]) for _ in range(n)]          # extremes of the allowed range
    elif rng.random() < 0.1:
        h = [rng.randint(0, 5)] * n                             # all equal
    else:
        h = [rng.randint(0, 5) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, h))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, h = nums[0], nums[1:]
    total = 0
    for i in range(n):
        tallest_left = max(h[:i + 1])
        tallest_right = max(h[i:])
        total += min(tallest_left, tallest_right) - h[i]
    return str(total)


def big(rng):
    n = 100000
    h = [rng.randint(0, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, h))}\n"
