"""Stress test for word-break: can s be cut into dictionary words (each word may be used many times)?"""


def gen(rng):
    letters = rng.choice(['a', 'ab', 'abc'])          # few letters, so many words match
    m = rng.randint(1, 12)
    s = ''.join(rng.choice(letters) for _ in range(m))
    n = rng.randint(1, 5)
    words = [''.join(rng.choice(letters) for _ in range(rng.randint(1, 4))) for _ in range(n)]
    return f"{s}\n{n}\n{' '.join(words)}\n"


def brute(inp):
    data = inp.split()
    s, n = data[0], int(data[1])
    words = data[2:2 + n]

    def can(start):
        # try every dictionary word as the next piece, with no memory at all
        if start == len(s):
            return True
        return any(s.startswith(w, start) and can(start + len(w)) for w in words)

    return "Yes" if can(0) else "No"


def big(rng):
    # s = 299 a's then one b; the words a, aa, ..., (20 a's) give a huge number of cuts, and the b blocks them all
    s = 'a' * 299 + 'b'
    words = ['a' * k for k in range(1, 21)]
    while len(words) < 1000:
        words.append(''.join(rng.choice('ac') for _ in range(rng.randint(1, 20))))
    return f"{s}\n{len(words)}\n{' '.join(words)}\n"
