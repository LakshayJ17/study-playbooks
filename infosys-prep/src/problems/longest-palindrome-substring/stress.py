"""Stress test for longest-palindrome-substring: the longest palindromic substring; on a tie, the one that starts first."""


def gen(rng):
    n = rng.randint(1, 12)
    letters = rng.choice(['a', 'ab', 'abc', 'abcd', 'xyz'])   # few letters, so palindromes are common
    return ''.join(rng.choice(letters) for _ in range(n)) + '\n'


def brute(inp):
    s = inp.split()[0]
    n = len(s)
    best = ''
    for i in range(n):                  # every substring s[i..j], checked by reversing it
        for j in range(i, n):
            t = s[i:j + 1]
            if t == t[::-1] and len(t) > len(best):
                best = t
    return best


def big(rng):
    # 1000 letters, mostly 'a' with a few 'b': many long palindromes, the slowest kind of input for expanding
    return ''.join('b' if rng.random() < 0.01 else 'a' for _ in range(1000)) + '\n'
