"""Stress test for group-anagrams: groups in order of first appearance, words in input order, one group per line."""
from collections import Counter


def gen(rng):
    n = rng.randint(1, 9)
    letters = rng.choice(['ab', 'abc', 'eat', 'xyz'])
    words = [''.join(rng.choice(letters) for _ in range(rng.randint(1, 3))) for _ in range(n)]
    return f"{n}\n{' '.join(words)}\n"


def brute(inp):
    data = inp.split()
    n, words = int(data[0]), data[1:]
    used = [False] * n
    lines = []
    for i in range(n):                  # each unused word starts a group; compare it with every later word
        if used[i]:
            continue
        group = [words[i]]
        used[i] = True
        for j in range(i + 1, n):
            if not used[j] and Counter(words[j]) == Counter(words[i]):
                group.append(words[j])
                used[j] = True
        lines.append(' '.join(group))
    return '\n'.join(lines)


def big(rng):
    n = 100000
    alphabet = 'abcdefghijklmnopqrstuvwxyz'
    bases = [''.join(rng.choice(alphabet) for _ in range(rng.randint(1, 20))) for _ in range(5000)]
    words = []
    for _ in range(n):              # shuffled copies of 5000 base words, so groups are large
        w = list(rng.choice(bases))
        rng.shuffle(w)
        words.append(''.join(w))
    return f"{n}\n{' '.join(words)}\n"
