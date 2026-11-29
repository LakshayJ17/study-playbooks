"""Stress test for anagram-check: YES if t uses exactly the same letters as s, the same number of times."""
import string


def gen(rng):
    letters = rng.choice(['a', 'ab', 'abc', 'xyz', 'az'])
    s = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 8)))
    pick = rng.random()
    if pick < 0.45:
        t = list(s)
        rng.shuffle(t)                               # a true anagram
        t = ''.join(t)
    elif pick < 0.7:
        t = list(s)
        t[rng.randrange(len(t))] = rng.choice(letters)   # one letter maybe changed
        rng.shuffle(t)
        t = ''.join(t)
    else:
        t = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 8)))
    return f"{s}\n{t}\n"


def brute(inp):
    s, t = inp.split()[:2]
    # count every letter in both words by scanning them
    for ch in string.ascii_lowercase:
        if s.count(ch) != t.count(ch):
            return 'NO'
    return 'YES'


def big(rng):
    s = ''.join(rng.choice(string.ascii_lowercase) for _ in range(100000))
    t = list(s)
    rng.shuffle(t)
    return s + '\n' + ''.join(t) + '\n'
