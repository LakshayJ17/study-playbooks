"""Stress test for first-unique-char: the first character (left to right) that appears exactly once, else -1."""


def gen(rng):
    n = rng.randint(1, 10)
    letters = rng.choice(['ab', 'abc', 'abcde', 'aAbB', 'xyz01'])   # few letters, so repeats are common
    return ''.join(rng.choice(letters) for _ in range(n)) + '\n'


def brute(inp):
    s = inp.split()[0]
    for i in range(len(s)):
        # count this character by scanning the whole word
        if sum(1 for j in range(len(s)) if s[j] == s[i]) == 1:
            return s[i]
    return '-1'


def big(rng):
    # 10^5 characters: every lowercase letter except z repeats, and the only unique one is the last
    body = ''.join(rng.choice('abcdefghijklmnopqrstuvwxy') for _ in range(99999 - 50))
    return body + 'abcdefghijklmnopqrstuvwxy' * 2 + 'z\n'
