import sys


def walk(u, time, adj, visited, dist):
    # follow every route out of u that does not visit a node twice
    for v, w in adj[u]:
        if not visited[v]:
            if time + w < dist[v]:
                dist[v] = time + w        # a faster arrival at v
            visited[v] = True
            walk(v, time + w, adj, visited, dist)
            visited[v] = False            # step back, so other routes may pass through v


def main():
    data = sys.stdin.read().split()
    n, m, src = int(data[0]), int(data[1]), int(data[2])
    adj = [[] for _ in range(n + 1)]      # adj[u] = list of (v, w): a cable from u to v that takes w time
    for e in range(m):
        u, v, w = int(data[3 + 3 * e]), int(data[4 + 3 * e]), int(data[5 + 3 * e])
        adj[u].append((v, w))

    INF = 10**18                          # "not reached yet"
    dist = [INF] * (n + 1)                # dist[v] = the fastest arrival at v found so far
    dist[src] = 0
    visited = [False] * (n + 1)           # visited[v]: v is already on the current route
    visited[src] = True
    walk(src, 0, adj, visited, dist)

    ans = max(dist[1:])                   # the signal is everywhere when the LAST node gets it
    print(ans if ans < INF else -1)


main()
