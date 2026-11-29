"""Stress test for majority-element: the value that appears more than n/2 times, or -1."""


def gen(rng):
    n = rng.randint(1, 9)
    pick = rng.random()
    if pick < 0.4:
        # plant a value about half of the time, so both answers are common
        m = rng.choice([0, 1, 7, 10**9])
        k = rng.randint(n // 2, n)            # n // 2 copies is NOT enough; n // 2 + 1 is
        a = [m] * k + [rng.randint(0, 3) for _ in range(n - k)]
        rng.shuffle(a)
    elif pick < 0.55:
        a = [rng.randint(0, 3)] * n           # all equal
    else:
        a = [rng.randint(0, 3) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    for x in a:
        times = sum(1 for y in a if y == x)   # count x by scanning the whole list
        if 2 * times > n:
            return str(x)
    return '-1'


def big(rng):
    n = 100000
    m = rng.randint(0, 10**9)
    a = [m] * (n // 2 + 1) + [rng.randint(0, 10**9) for _ in range(n - n // 2 - 1)]
    rng.shuffle(a)
    return f"{n}\n{' '.join(map(str, a))}\n"
