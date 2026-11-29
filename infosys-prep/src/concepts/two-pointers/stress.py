"""Stress test for the two-pointers template: n sorted numbers and a target; print the 0-based
indices L R of the pair the two pointers find, or -1.

If several pairs add up to the target, the pointers always stop at the pair with the smallest
left index, and for that left index the largest right index. brute() finds exactly that pair
with a plain double loop: i from the left, j from the right."""


def gen(rng):
    n = rng.randint(1, 8)
    kind = rng.randint(1, 4)
    if kind == 1:                                   # all equal
        a = [rng.randint(-3, 3)] * n
    elif kind == 2:                                 # extremes of the range
        a = sorted(rng.choice([-10**9, 0, 10**9]) for _ in range(n))
    else:
        a = sorted(rng.randint(-6, 6) for _ in range(n))
    if n >= 2 and rng.random() < 0.7:               # usually pick a target that some pair hits
        i, j = sorted(rng.sample(range(n), 2))
        target = a[i] + a[j]
    else:
        target = rng.randint(-13, 13)
    return f"{n}\n{' '.join(map(str, a))}\n{target}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, a, target = t[0], t[1:1 + t[0]], t[1 + t[0]]
    for i in range(n):
        for j in range(n - 1, i, -1):
            if a[i] + a[j] == target:
                return f"{i} {j}"
    return "-1"


def big(rng):
    n = 100000
    a = sorted(rng.randint(-10**9, 10**9) for _ in range(n))
    return f"{n}\n{' '.join(map(str, a))}\n{2 * 10**9}\n"   # no pair: the pointers walk all the way
