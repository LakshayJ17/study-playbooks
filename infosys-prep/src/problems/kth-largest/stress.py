"""Stress test for kth-largest: the k-th biggest number, counting repeated values separately."""


def gen(rng):
    n = rng.randint(1, 10)
    k = rng.randint(1, n)
    lo, hi = rng.choice([(1, 3), (-5, 5), (-10**9, 10**9), (4, 4)])
    a = [rng.randint(lo, hi) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, a = nums[0], nums[1], nums[2:]
    a = list(a)
    # remove the biggest number k - 1 times; the biggest left over is the answer
    for _ in range(k - 1):
        a.remove(max(a))
    return str(max(a))


def big(rng):
    n = 100000
    k = 50000                 # k in the middle: the heap holds 50,000 numbers
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, a))}\n"
