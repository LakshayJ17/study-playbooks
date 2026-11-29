import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    adj = [[] for _ in range(n)]      # adj[u] = the courses that need u first
    indeg = [0] * n                   # indeg[v] = prerequisites of v that are not finished yet
    for e in range(m):
        u, v = int(data[2 + 2 * e]), int(data[3 + 2 * e])
        adj[u].append(v)              # u must come before v
        indeg[v] += 1

    # round 1: every course with no prerequisite at all
    ready = [v for v in range(n) if indeg[v] == 0]
    order = []
    while ready:
        ready.sort()                  # inside one round, smaller numbers first
        next_ready = []
        for u in ready:
            order.append(u)           # finish course u
            for v in adj[u]:
                indeg[v] -= 1         # one prerequisite of v is now done
                if indeg[v] == 0:
                    next_ready.append(v)   # all of v's prerequisites are done: v joins the next round
        ready = next_ready

    if len(order) == n:
        print("Yes")
        print(' '.join(map(str, order)))
    else:
        print("No")                   # the missing courses sit in a cycle, or wait for one


main()
