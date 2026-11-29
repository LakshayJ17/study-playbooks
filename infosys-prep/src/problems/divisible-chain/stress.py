"""Stress test for divisible-chain: arrays of length k from 1..n where each element divides the next, mod 10000."""

MOD = 10000


def gen(rng):
    r = rng.random()
    if r < 0.15:
        n, k = 1, rng.randint(1, 6)
    elif r < 0.3:
        n, k = rng.randint(1, 8), 1
    else:
        n, k = rng.randint(1, 16), rng.randint(1, 8)
    return f"{n} {k}\n"


def brute(inp):
    n, k = map(int, inp.split()[:2])
    # list every valid array one by one (depth-first) and count them
    count = 0
    stack = [[v] for v in range(1, n + 1)]
    while stack:
        arr = stack.pop()
        if len(arr) == k:
            count += 1
            continue
        last = arr[-1]
        for nxt in range(1, n + 1):
            if nxt % last == 0:
                stack.append(arr + [nxt])
    return str(count % MOD)


def big(rng):
    # the source gives no limits; the page plans for n up to 10^5 and k up to 20
    return "100000 20\n"
