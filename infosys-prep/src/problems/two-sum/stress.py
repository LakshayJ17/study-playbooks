"""Stress test for two-sum: count pairs i < j with a[i] + a[j] == k."""


def gen(rng):
    n = rng.randint(1, 9)
    a = [rng.randint(1, 6) for _ in range(n)]
    k = rng.randint(2, 12)
    return f"{n} {k}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, a = nums[0], nums[1], nums[2:]
    return str(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == k))


def big(rng):
    n = 100000
    a = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n} {10**9}\n{' '.join(map(str, a))}\n"
