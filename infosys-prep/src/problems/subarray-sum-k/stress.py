"""Stress test for subarray-sum-k: count the stretches a[i..j] whose total is exactly k (numbers may be negative)."""


def gen(rng):
    n = rng.randint(1, 9)
    if rng.random() < 0.2:      # extremes of the allowed range
        a = [rng.choice([-10**9, 0, 10**9]) for _ in range(n)]
        k = rng.choice([-10**9, 0, 10**9, 2 * 10**9, -3 * 10**9])
    else:
        a = [rng.randint(-3, 3) for _ in range(n)]
        k = rng.randint(-5, 5)
    return f"{n} {k}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, a = nums[0], nums[1], nums[2:]
    count = 0
    for i in range(n):
        for j in range(i, n):
            if sum(a[i:j + 1]) == k:
                count += 1
    return str(count)


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    i = rng.randint(0, n - 1)
    j = rng.randint(i, n - 1)
    k = sum(a[i:j + 1])          # at least one stretch matches
    return f"{n} {k}\n{' '.join(map(str, a))}\n"
