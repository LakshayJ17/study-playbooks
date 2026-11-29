"""Stress test for climb-stairs: ways to climb n stairs with 1- or 2-steps, modulo 1,000,000,007."""
from math import comb

MOD = 1000000007


def gen(rng):
    r = rng.random()
    if r < 0.5:
        n = rng.randint(1, 20)
    else:
        n = rng.randint(21, 3000)       # large enough that the % really matters
    return f"{n}\n"


def brute(inp):
    n = int(inp.split()[0])
    if n <= 20:
        # write out every list of 1s and 2s that adds up to n, and count them
        count = 0
        stack = [0]
        while stack:
            total = stack.pop()
            if total == n:
                count += 1
            elif total < n:
                stack.append(total + 1)
                stack.append(total + 2)
        return str(count % MOD)
    # bigger n: a way with k two-steps has n - 2k one-steps, n - k moves in all,
    # and the k two-steps can sit in any k of those n - k places (exact big integers)
    return str(sum(comb(n - k, k) for k in range(n // 2 + 1)) % MOD)


def big(rng):
    return "1000000\n"
