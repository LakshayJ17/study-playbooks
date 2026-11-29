"""Stress test for prime-queries: how many primes lie in [l, r] for each query."""


def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


def gen(rng):
    q = rng.randint(1, 5)
    lines = []
    top = rng.choice([1, 2, 3, 10, 30, 200, 2000])
    for _ in range(q):
        l = rng.randint(1, top)
        r = rng.randint(l, top)
        if rng.random() < 0.2:
            r = l                                                     # a single number
        lines.append(f"{l} {r}")
    return f"{q}\n" + "\n".join(lines) + "\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    q = nums[0]
    out = []
    for i in range(q):
        l, r = nums[1 + 2 * i], nums[2 + 2 * i]
        out.append(str(sum(1 for x in range(l, r + 1) if is_prime(x))))
    return "\n".join(out)


def big(rng):
    q = 100000
    lines = ["1 1000000"]
    for _ in range(q - 1):
        l = rng.randint(1, 1000000)
        r = rng.randint(l, 1000000)
        lines.append(f"{l} {r}")
    return f"{q}\n" + "\n".join(lines) + "\n"
