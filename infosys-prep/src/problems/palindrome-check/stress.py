"""Stress test for palindrome-check: YES if the line reads the same both ways after keeping only
letters and digits and ignoring case, else NO."""
import string

KEEP = set(string.ascii_letters + string.digits)
SIGNS = " ,.!'?:-"


def gen(rng):
    letters = rng.choice(['ab', 'aA', 'abc', 'xY1', '0P'])
    if rng.random() < 0.5:
        # build a palindrome on purpose: a half, a middle, the mirrored half with random case changes
        half = [rng.choice(letters) for _ in range(rng.randint(0, 4))]
        mid = [rng.choice(letters)] if rng.random() < 0.5 else []
        core = half + mid + half[::-1]
        core = [c.swapcase() if rng.random() < 0.3 else c for c in core]
    else:
        core = [rng.choice(letters) for _ in range(rng.randint(1, 8))]
    out = []
    for c in core:
        while rng.random() < 0.3:
            out.append(rng.choice(SIGNS))           # signs and spaces anywhere
        out.append(c)
    if rng.random() < 0.2 or not out:
        out.append(rng.choice(SIGNS[1:]))
    return ''.join(out) + '\n'


def brute(inp):
    s = inp.split('\n')[0]
    kept = [ch.lower() for ch in s if ch in KEEP]
    return 'YES' if kept == kept[::-1] else 'NO'


def big(rng):
    # about 10^5 characters: a mirrored palindrome with random case and signs sprinkled in
    half = [rng.choice('abcdefghij0123456789') for _ in range(45000)]
    core = half + half[::-1]
    out = []
    for c in core:
        if rng.random() < 0.1:
            out.append(rng.choice(SIGNS))
        out.append(c.upper() if rng.random() < 0.5 else c)
    return ''.join(out) + '\n'
