"""Stress test for string-compression: write each run of equal letters as the letter and the run length."""
import re


def gen(rng):
    n = rng.randint(1, 14)
    letters = rng.choice(['a', 'ab', 'abc', 'xyz', 'az'])
    s = ''
    while len(s) < n:   # build runs of random length, so long runs (10 or more) appear too
        s += rng.choice(letters) * rng.choice([1, 1, 2, 3, 10, 11])
    return s[:n] + '\n'


def brute(inp):
    s = inp.split()[0]
    # a regular expression finds each maximal run: one letter, then more copies of the same letter
    return ''.join(m.group(1) + str(len(m.group(0))) for m in re.finditer(r'(.)\1*', s))


def big(rng):
    # 10^5 letters with many short runs, so the answer is long (about 2 * 10^5 characters)
    parts, total = [], 0
    while total < 100000:
        k = rng.randint(1, 3)
        parts.append(rng.choice('abcdefghijklmnopqrstuvwxyz') * k)
        total += k
    return ''.join(parts)[:100000] + '\n'
