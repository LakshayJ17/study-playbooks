"""Stress test for xor-sum: the largest (x ^ a[0]) + ... + (x ^ a[n-1]) over 0 <= x <= k."""


def gen(rng):
    n = rng.randint(1, 6)
    hi = rng.choice([1, 7, 15, 63, 10**9])
    a = [rng.randint(0, hi) for _ in range(n)]
    if rng.random() < 0.15:
        a = [a[0]] * n                                 # all equal
    k = rng.choice([0, 1, rng.randint(0, 20), rng.randint(0, 200)])
    return f"{n} {k}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, a = nums[0], nums[1], nums[2:]
    return str(max(sum(x ^ v for v in a) for x in range(k + 1)))


def big(rng):
    n = 100000
    a = [rng.randint(0, 10**9) for _ in range(n)]
    return f"{n} {10**9}\n{' '.join(map(str, a))}\n"
