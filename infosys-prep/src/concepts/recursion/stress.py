"""Stress test for the recursion template: print every subset of n numbers, "take" before
"leave", so the full set comes first and {} comes last."""


def gen(rng):
    n = rng.randint(0, 6)
    if rng.random() < 0.3:
        a = [rng.randint(-3, 3)] * n                # all equal
    else:
        a = [rng.randint(-10, 10) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, nums = t[0], t[1:]
    # Count a bitmask down from 11...1 to 00...0. The leftmost bit belongs to nums[0];
    # 1 means "take". Counting down lists "take" before "leave" at every position.
    lines = []
    for mask in range((1 << n) - 1, -1, -1):
        chosen = [nums[i] for i in range(n) if mask >> (n - 1 - i) & 1]
        lines.append('{' + ' '.join(map(str, chosen)) + '}')
    return "\n".join(lines)


def big(rng):
    n = 20
    a = [rng.randint(1, 100) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
