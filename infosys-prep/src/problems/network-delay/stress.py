"""Stress test for network-delay: time until every node has the signal (largest shortest distance from src), or -1."""


def gen(rng):
    n = rng.randint(1, 6)
    m = rng.randint(0, 10)
    src = rng.randint(1, n)
    top = rng.choice([1, 9, 1000000])
    lines = [f"{rng.randint(1, n)} {rng.randint(1, n)} {rng.randint(1, top)}" for _ in range(m)]
    return f"{n} {m} {src}\n" + ''.join(x + '\n' for x in lines)


def brute(inp):
    nums = list(map(int, inp.split()))
    n, m, src = nums[0], nums[1], nums[2]
    edges = [tuple(nums[3 + 3 * e: 6 + 3 * e]) for e in range(m)]
    best = {src: 0}

    def walk(u, time, visited):
        # follow every simple route out of u and remember the fastest arrival at each node
        for a, b, w in edges:
            if a == u and b not in visited:
                if b not in best or time + w < best[b]:
                    best[b] = time + w
                walk(b, time + w, visited | {b})

    walk(src, 0, {src})
    if len(best) < n:
        return "-1"
    return str(max(best.values()))


def big(rng):
    n, m = 100000, 200000
    src = rng.randint(1, n)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    order.remove(src)
    order.insert(0, src)
    lines = []
    for t in range(1, n):                     # every node gets a cable from some node placed before it: all reachable
        lines.append(f"{order[rng.randrange(t)]} {order[t]} {rng.randint(1, 10**6)}")
    while len(lines) < m:
        lines.append(f"{rng.randint(1, n)} {rng.randint(1, n)} {rng.randint(1, 10**6)}")
    rng.shuffle(lines)
    return f"{n} {m} {src}\n" + '\n'.join(lines) + '\n'
