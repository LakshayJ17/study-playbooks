"""Stress test for edit-distance: fewest single-letter inserts, deletes or replaces that turn a into b."""
from collections import deque


def gen(rng):
    letters = rng.choice(['a', 'ab', 'abc'])
    a = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 5)))
    b = ''.join(rng.choice(letters) for _ in range(rng.randint(1, 5)))
    return f"{a} {b}\n" if rng.random() < 0.5 else f"{a}\n{b}\n"


def brute(inp):
    a, b = inp.split()[:2]
    letters = sorted(set(a + b))
    # breadth-first search over words: every word one edit away is one step further
    dist = {a: 0}
    q = deque([a])
    while q:
        w = q.popleft()
        if w == b:
            return str(dist[w])
        nxt = []
        for i in range(len(w) + 1):
            for ch in letters:
                nxt.append(w[:i] + ch + w[i:])            # insert
        for i in range(len(w)):
            nxt.append(w[:i] + w[i + 1:])                 # delete
            for ch in letters:
                if ch != w[i]:
                    nxt.append(w[:i] + ch + w[i + 1:])    # replace
        for x in nxt:
            if x not in dist and len(x) <= max(len(a), len(b)) + 1:
                dist[x] = dist[w] + 1
                q.append(x)
    return 'unreachable'


def big(rng):
    a = ''.join(rng.choice('abcdefghij') for _ in range(1000))
    b = ''.join(rng.choice('abcdefghij') for _ in range(1000))
    return f"{a} {b}\n"
