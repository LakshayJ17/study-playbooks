"""Stress test for the complexity template: read n numbers fast and print their sum."""


def gen(rng):
    n = rng.choice([1, 1, 2, 3, 5, 10])
    vals = [rng.choice([rng.randint(-10, 10), 10**9, -10**9, rng.randint(-10**9, 10**9)]) for _ in range(n)]
    # the numbers may be spread over several lines; the template must not care
    lines, i = [], 0
    while i < n:
        k = rng.randint(1, 3)
        lines.append(' '.join(map(str, vals[i:i + k])))
        i += k
    return f"{n}\n" + '\n'.join(lines) + '\n'


def brute(inp):
    t = list(map(int, inp.split()))
    total = 0
    for i in range(t[0]):
        total = total + t[1 + i]
    return str(total)


def big(rng):
    n = 1000000                                       # "N <= 10^6: O(n) and fast input"
    return f"{n}\n{' '.join(str(rng.randint(-10**9, 10**9)) for _ in range(n))}\n"
