"""Stress test for median-stream: the median after each new number, printed with one decimal."""


def gen(rng):
    n = rng.randint(1, 10)
    lo, hi = rng.choice([(-3, 3), (1, 9), (-10**9, 10**9), (10**9 - 2, 10**9)])
    a = [rng.randint(lo, hi) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    out = []
    for k in range(1, n + 1):
        b = sorted(a[:k])                      # sort everything seen so far, from scratch
        if k % 2 == 1:
            twice = 2 * b[k // 2]
        else:
            twice = b[k // 2 - 1] + b[k // 2]
        # write twice / 2 with exactly one decimal, using whole numbers only
        sign = '-' if twice < 0 else ''
        whole, half = divmod(abs(twice), 2)
        out.append(f"{sign}{whole}.{5 if half else 0}")
    return ' '.join(out)


def big(rng):
    n = 100000
    a = [rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
