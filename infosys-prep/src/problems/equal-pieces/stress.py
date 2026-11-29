"""Stress test for equal-pieces: rearrange s, then cut it into as many identical pieces as possible."""


def gen(rng):
    letters = rng.choice(['a', 'ab', 'abc', 'abcdz'])
    if rng.random() < 0.5:
        piece = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 4)))
        s = list(piece * rng.randint(1, 4))      # made of identical pieces, then shuffled
        rng.shuffle(s)
        s = ''.join(s)
    else:
        s = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 12)))
    return s + '\n'


def brute(inp):
    s = inp.split()[0]
    # try every number of pieces p from len(s) down to 1; p works when it splits every letter evenly
    for p in range(len(s), 0, -1):
        if len(s) % p == 0 and all(s.count(ch) % p == 0 for ch in set(s)):
            return str(p)
    return '1'


def big(rng):
    # the limit is 2 * 10^5 letters
    piece = ''.join(rng.choice('abcdefghijklmnopqrstuvwxyz') for _ in range(50))
    s = list(piece * 4000)
    rng.shuffle(s)
    return ''.join(s) + '\n'
