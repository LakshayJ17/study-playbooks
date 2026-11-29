"""Stress test for stock-profit: best price[j] - price[i] with i < j, or 0 if none is positive."""


def gen(rng):
    n = rng.randint(1, 9)
    hi = rng.choice([1, 3, 10, 10**9])
    price = [rng.randint(1, hi) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, price))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, price = nums[0], nums[1:]
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            best = max(best, price[j] - price[i])
    return str(best)


def big(rng):
    n = 100000
    price = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, price))}\n"
