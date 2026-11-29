"""Stress test for decode-ways: ways to read a digit string as letters A = 1 ... Z = 26, modulo 10^9 + 7."""

MOD = 10**9 + 7


def gen(rng):
    n = rng.randint(1, 12)
    digits = rng.choice(['0123456789', '0012', '1122', '120', '2567'])   # lots of 0, 1 and 2, where the traps are
    return ''.join(rng.choice(digits) for _ in range(n)) + '\n'


def brute(inp):
    s = inp.split()[0]

    def count(i):
        # list every way to cut s[i:] into pieces that are the numbers 1..26 (no leading 0)
        if i == len(s):
            return 1
        total = 0
        for size in (1, 2):
            piece = s[i:i + size]
            if len(piece) == size and piece[0] != '0' and 1 <= int(piece) <= 26:
                total += count(i + size)
        return total

    return str(count(0) % MOD)


def big(rng):
    # 10^5 digits, mostly 1s and 2s so that the count is huge, with a few zeros after a 1 or 2
    out = []
    while len(out) < 100000:
        out.append(rng.choice(['1', '2', '1', '2', '10', '20', '3']))
    return ''.join(out)[:100000] + '\n'
