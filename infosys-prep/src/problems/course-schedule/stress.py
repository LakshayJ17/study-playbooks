"""Stress test for course-schedule: Yes + the round-by-round order (smaller numbers first in a round), or No."""


def gen(rng):
    n = rng.randint(1, 7)
    m = rng.randint(0, 10) if n > 1 else 0
    edges = []
    for _ in range(m):
        u, v = rng.sample(range(n), 2)             # u must come before v (u != v)
        edges.append(f"{u} {v}")
    return f"{n} {m}\n" + ''.join(e + '\n' for e in edges)


def brute(inp):
    nums = list(map(int, inp.split()))
    n, m = nums[0], nums[1]
    pre = [set() for _ in range(n)]
    for e in range(m):
        pre[nums[3 + 2 * e]].add(nums[2 + 2 * e])
    taken = set()
    order = []
    while len(taken) < n:
        # this round: every course not taken yet whose prerequisites were all taken in EARLIER rounds
        now = [v for v in range(n) if v not in taken and pre[v] <= taken]
        if not now:
            return "No"
        order += now
        taken |= set(now)
    return "Yes\n" + ' '.join(map(str, order))


def big(rng):
    n, m = 10000, 50000
    p = list(range(n))
    rng.shuffle(p)
    edges = [(p[t], p[t + 1]) for t in range(n - 1)]       # a chain through every course: 10^4 rounds deep
    while len(edges) < m:
        i, j = sorted(rng.sample(range(n), 2))
        edges.append((p[i], p[j]))                         # earlier in p -> later in p, so there is no cycle
    rng.shuffle(edges)
    return f"{n} {m}\n" + ''.join(f"{u} {v}\n" for u, v in edges)
