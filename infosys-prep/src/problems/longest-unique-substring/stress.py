"""Stress test for longest-unique-substring: longest block of neighbouring letters with no letter twice."""
import string


def gen(rng):
    n = rng.randint(1, 14)
    letters = string.ascii_lowercase[:rng.choice([1, 2, 3, 5, 26])]   # few letters make repeats likely
    return ''.join(rng.choice(letters) for _ in range(n)) + '\n'


def brute(inp):
    s = inp.split()[0]
    best = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            piece = s[i:j + 1]
            if len(set(piece)) == len(piece):    # every letter different
                best = max(best, len(piece))
    return str(best)


def big(rng):
    return ''.join(rng.choice(string.ascii_lowercase) for _ in range(100000)) + '\n'
