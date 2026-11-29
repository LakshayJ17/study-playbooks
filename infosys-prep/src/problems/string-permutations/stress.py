"""Stress test for string-permutations: every different arrangement of the letters, in dictionary order."""
from itertools import permutations


def gen(rng):
    n = rng.randint(1, 6)
    pool = rng.choice(['a', 'ab', 'abc', 'abcz', 'xyz', 'abcdef'])
    return ''.join(rng.choice(pool) for _ in range(n)) + '\n'


def brute(inp):
    s = inp.split()[0]
    return '\n'.join(sorted(set(''.join(p) for p in permutations(s))))


def big(rng):
    letters = list('abcdefgh')       # 8 different letters: the largest output, 8! = 40,320 words
    rng.shuffle(letters)
    return ''.join(letters) + '\n'
