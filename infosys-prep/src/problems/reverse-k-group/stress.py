"""Stress test for reverse-k-group: reverse each full block of k values; a short last block stays."""


def gen(rng):
    n = rng.randint(1, 10)
    k = rng.choice([1, n, rng.randint(1, n)])
    if rng.random() < 0.3:
        a = [rng.choice([-10**9, 10**9, 0]) for _ in range(n)]
    else:
        a = [rng.randint(-9, 9) for _ in range(n)]
    return f"{n} {k}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, k, a = nums[0], nums[1], nums[2:]
    out = []
    for s in range(0, n, k):
        block = a[s:s + k]
        out += block[::-1] if len(block) == k else block
    return " ".join(map(str, out))


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n} 3\n{' '.join(map(str, a))}\n"
