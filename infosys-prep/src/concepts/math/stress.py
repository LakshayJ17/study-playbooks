"""Stress test for the maths template: read a b n, print gcd(a, b), lcm(a, b),
the number of primes <= n, and a^b mod 10^9 + 7."""

MOD = 10**9 + 7


def gen(rng):
    kind = rng.randint(1, 4)
    if kind == 1:                       # equal values
        a = b = rng.randint(1, 30)
    elif kind == 2:                     # one of them is 1
        a, b = 1, rng.randint(1, 60)
        if rng.random() < 0.5:
            a, b = b, a
    else:
        a, b = rng.randint(1, 60), rng.randint(1, 60)
    n = rng.choice([1, 2, 3, rng.randint(1, 200)])
    return f"{a} {b} {n}\n"


def brute(inp):
    a, b, n = map(int, inp.split())
    g = max(d for d in range(1, min(a, b) + 1) if a % d == 0 and b % d == 0)
    m = a
    while m % b:                        # walk the multiples of a until b divides one
        m += a
    primes = sum(1 for x in range(2, n + 1) if all(x % d for d in range(2, x)))
    p = 1
    for _ in range(b):                  # multiply b times
        p = p * a % MOD
    return f"{g}\n{m}\n{primes}\n{p}"


def big(rng):
    return f"{rng.randint(9 * 10**8, 10**9)} {rng.randint(9 * 10**8, 10**9)} 1000000\n"
