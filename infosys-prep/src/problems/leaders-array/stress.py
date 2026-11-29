"""Stress test for leaders-array: numbers strictly greater than every number to their right, in array order."""


def gen(rng):
    n = rng.randint(1, 10)
    pick = rng.choice([(1, 3), (0, 9), (-5, 5), (-10**9, 10**9), (7, 7)])
    a = [rng.randint(*pick) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    # check every number against every number to its right
    leaders = [a[i] for i in range(n) if all(a[i] > a[j] for j in range(i + 1, n))]
    return ' '.join(map(str, leaders))


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
