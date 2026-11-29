import sys
import heapq


def main():
    data = sys.stdin.read().split()
    n, m, src = int(data[0]), int(data[1]), int(data[2])
    adj = [[] for _ in range(n + 1)]      # adj[u] = list of (v, w): a cable from u to v that takes w time; nodes are 1..n
    for e in range(m):
        u, v, w = int(data[3 + 3 * e]), int(data[4 + 3 * e]), int(data[5 + 3 * e])
        adj[u].append((v, w))

    INF = 10**18                          # "not reached yet"
    dist = [INF] * (n + 1)                # dist[v] = the earliest time we know the signal can reach v
    dist[src] = 0
    heap = [(0, src)]                     # (time, node) pairs; the smallest time comes out first
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                      # an old entry: u was already reached faster
        for v, w in adj[u]:
            if d + w < dist[v]:           # going through u reaches v sooner
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))

    ans = max(dist[1:])                   # the signal is everywhere when the LAST node gets it
    print(ans if ans < INF else -1)


main()
