"""Stress test for mountain: fewest changes to make the array c, c+1, ..., c+1, c."""


def gen(rng):
    n = rng.randint(1, 9)
    top = rng.choice([2, 5, 10**9])
    a = [rng.randint(-top if rng.random() < 0.3 else 0, top) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    best = n
    # the end value c of the best mountain keeps at least one element, so c = a[j] - (distance of j)
    # for some j. Try every such c, build the whole mountain and count the differences.
    for j in range(n):
        c = a[j] - min(j, n - 1 - j)
        mountain = [c + min(i, n - 1 - i) for i in range(n)]
        best = min(best, sum(1 for i in range(n) if a[i] != mountain[i]))
    return str(best)


def big(rng):
    n = 100000
    a = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
