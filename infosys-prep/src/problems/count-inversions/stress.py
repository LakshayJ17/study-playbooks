"""Stress test for count-inversions: pairs i < j with a[i] > a[j]."""


def gen(rng):
    n = rng.randint(1, 9)
    top = rng.choice([1, 3, 6, 10**9])                # small tops give many equal values
    a = [rng.randint(1, top) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    return str(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] > a[j]))


def big(rng):
    n = 100000
    a = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
