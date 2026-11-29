"""Stress test for subset-xor: the largest XOR of at least 1 and at most n // 2 of the numbers."""


def gen(rng):
    n = rng.choice([2, 2, 4, 6, 8, 10, 12])
    hi = rng.choice([1, 3, 7, 15, 63, 127, 1000, 10**6])
    if rng.random() < 0.15:
        a = [rng.randint(1, hi)] * n                    # all equal
    else:
        a = [rng.randint(1, hi) for _ in range(n)]
    if rng.random() < 0.15:
        a[rng.randrange(n)] = 10**6                     # the largest allowed value
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    best = 0
    for mask in range(1, 1 << n):                       # every non-empty subset
        if bin(mask).count('1') <= n // 2:
            x = 0
            for i in range(n):
                if mask >> i & 1:
                    x ^= a[i]
            best = max(best, x)
    return str(best)


def big(rng):
    # n = 38 is the largest n that still runs the DP (budget 19 < 20 bits), with values up to 10^6
    n = 38
    a = [rng.randint(1, 10**6) for _ in range(n)]
    a[0] = 10**6
    return f"{n}\n{' '.join(map(str, a))}\n"
