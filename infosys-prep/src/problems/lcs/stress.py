"""Stress test for lcs: length of the longest common subsequence of two strings."""
from itertools import combinations


def gen(rng):
    letters = rng.choice(['A', 'AB', 'ABC', 'ABCDE', 'abcxyz'])
    s = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 8)))
    t = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 8)))
    if rng.random() < 0.1:
        t = s                                          # identical strings
    sep = rng.choice([' ', '\n'])                     # one line or two lines
    return f"{s}{sep}{t}\n"


def is_subsequence(sub, t):
    k = 0
    for ch in t:
        if k < len(sub) and sub[k] == ch:
            k += 1
    return k == len(sub)


def brute(inp):
    s, t = inp.split()
    # try every subsequence of s, longest first, and keep the first that is also inside t
    for size in range(len(s), 0, -1):
        for picks in combinations(range(len(s)), size):
            if is_subsequence(''.join(s[i] for i in picks), t):
                return str(size)
    return '0'


def big(rng):
    m = n = 5000                                      # the largest lengths named in the writeup
    s = ''.join(rng.choice('ACGT') for _ in range(m))
    t = ''.join(rng.choice('ACGT') for _ in range(n))
    return f"{s} {t}\n"
