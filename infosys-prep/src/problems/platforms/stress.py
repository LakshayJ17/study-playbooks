"""Stress test for platforms: the most trains present at one moment (a train arriving when another leaves still counts)."""


def gen(rng):
    n = rng.randint(1, 8)
    arr, dep = [], []
    for _ in range(n):
        if rng.random() < 0.3:
            a = rng.choice([0, 900, 1000, 2359])                     # repeated and extreme times
        else:
            a = rng.randint(0, 2359)
        d = min(2359, a + rng.choice([0, 0, 1, rng.randint(0, 120), rng.randint(0, 2359)]))
        arr.append(a)
        dep.append(d)
    return f"{n}\n{' '.join(map(str, arr))}\n{' '.join(map(str, dep))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n = nums[0]
    arr, dep = nums[1:1 + n], nums[1 + n:1 + 2 * n]
    # try every moment of the day and count the trains standing at the station
    return str(max(sum(1 for i in range(n) if arr[i] <= t <= dep[i]) for t in range(0, 2360)))


def big(rng):
    n = 100000
    arr = [rng.randint(0, 2359) for _ in range(n)]
    dep = [min(2359, a + rng.randint(0, 300)) for a in arr]
    return f"{n}\n{' '.join(map(str, arr))}\n{' '.join(map(str, dep))}\n"
