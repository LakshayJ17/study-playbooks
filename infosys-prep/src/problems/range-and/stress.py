"""Stress test for range-and: L & (L+1) & ... & R."""

TOP = 2**31 - 1   # the largest value in the tests (about 2.1 * 10^9)


def gen(rng):
    pick = rng.random()
    if pick < 0.4:
        L = rng.randint(0, 64)
        R = rng.randint(L, 70)
    elif pick < 0.5:
        L = R = rng.choice([0, 1, TOP, rng.randint(0, TOP)])          # L equal to R
    else:
        L = rng.randint(0, TOP)
        R = min(TOP, L + rng.randint(0, 3000))                        # big numbers, short range (brute must loop)
    return f"{L} {R}\n"


def brute(inp):
    L, R = map(int, inp.split())
    ans = L
    for x in range(L, R + 1):
        ans &= x
    return str(ans)


def big(rng):
    return f"{rng.randint(0, 1000)} {TOP}\n"
