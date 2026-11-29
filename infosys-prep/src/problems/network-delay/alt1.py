import sys


def main():
    data = sys.stdin.read().split()
    n, m, src = int(data[0]), int(data[1]), int(data[2])
    edges = []                            # every cable as (u, v, w); nodes are 1..n
    for e in range(m):
        edges.append((int(data[3 + 3 * e]), int(data[4 + 3 * e]), int(data[5 + 3 * e])))

    INF = 10**18                          # "not reached yet"
    dist = [INF] * (n + 1)
    dist[src] = 0
    # a fastest route uses at most n - 1 cables, so n - 1 rounds are always enough
    for _ in range(n - 1):
        changed = False
        for u, v, w in edges:             # try every cable once per round
            if dist[u] + w < dist[v]:     # (a node at INF can never improve anything, since INF + w is huge)
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break                         # a whole round with no change: every dist is final

    ans = max(dist[1:])
    print(ans if ans < INF else -1)


main()
