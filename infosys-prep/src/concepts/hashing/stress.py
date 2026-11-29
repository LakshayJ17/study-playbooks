"""Stress test for the hashing template: each distinct value with its count, in order of first appearance."""


def gen(rng):
    n = rng.choice([1, 1, 2, 3, 5, 8, 12])
    r = rng.random()
    if r < 0.5:
        nums = [rng.randint(-3, 3) for _ in range(n)]           # many repeats, negatives
    elif r < 0.8:
        pool = [10**18, -10**18, 10**18 - 1, 2**53 + 1, 2**31, -2**31 - 1, 10**9, 0]
        nums = [rng.choice(pool) for _ in range(n)]             # extremes of a Java long
    else:
        nums = [rng.randint(-10**18, 10**18) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, nums))}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, nums = t[0], t[1:1 + t[0]]
    out = []
    for i in range(n):
        if nums[i] not in nums[:i]:                             # first time we meet this value
            out.append(f"{nums[i]} {nums.count(nums[i])}")
    return '\n'.join(out)


def big(rng):
    n = 100000
    return f"{n}\n{' '.join(str(rng.randint(-10**18, 10**18) if rng.random() < 0.5 else rng.randint(1, 1000)) for _ in range(n))}\n"
