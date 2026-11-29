"""Stress test for min-base: the smallest base B >= 2 in which every digit of m is the same."""


def gen(rng):
    r = rng.random()
    if r < 0.1:
        m = rng.randint(1, 5)
    elif r < 0.6:
        m = rng.randint(1, 3000)
    else:
        m = rng.randint(3000, 60000)
    return f"{m}\n"


def brute(inp):
    m = int(inp.split()[0])
    base = 2
    while True:                       # try every base in order; the first that works is the answer
        digits, x = [], m
        while x > 0:
            digits.append(x % base)
            x //= base
        if len(set(digits)) == 1:
            return str(base)
        base += 1


def big(rng):
    return "999999999989\n"          # a prime near 10^12: part 1 runs all the way to 10^6
