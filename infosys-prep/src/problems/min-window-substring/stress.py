"""Stress test for min-window-substring: the shortest piece of s that contains every character of t
(with repeats); the leftmost one if several are equally short; -1 if there is none."""
from collections import Counter


def gen(rng):
    letters = rng.choice(['ab', 'abc', 'aAbB', 'xyz', 'a'])
    s = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 10)))
    t = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 4)))
    return f"{s}\n{t}\n"


def brute(inp):
    s, t = inp.split()[:2]
    want = Counter(t)
    best = None
    for i in range(len(s)):                      # every start
        for j in range(i + 1, len(s) + 1):       # every end
            have = Counter(s[i:j])
            if all(have[c] >= want[c] for c in want):
                if best is None or j - i < len(best):
                    best = s[i:j]                # strictly shorter only, so the leftmost of a length wins
                break                            # longer pieces from this start are never shorter
    return best if best is not None else '-1'


def big(rng):
    # |s| = 10^5 from a few letters; t needs 3 a's, 2 b's and one each of c, d, e
    s = ''.join(rng.choice('abcde') for _ in range(100000))
    return s + '\n' + 'aaabbcde' + '\n'
