import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pre = [[] for _ in range(n)]          # pre[v] = the courses that must come before v
    for e in range(m):
        u, v = int(data[2 + 2 * e]), int(data[3 + 2 * e])
        pre[v].append(u)

    taken = [False] * n                   # taken[v] = v is already in the order
    order = []
    while len(order) < n:
        # this round: scan every course; take it if all its prerequisites were taken in earlier rounds
        now = []
        for v in range(n):
            if not taken[v] and all(taken[u] for u in pre[v]):
                now.append(v)
        if not now:
            print("No")                   # nobody can start: the rest wait on a cycle
            return
        for v in now:
            taken[v] = True               # mark them only after the scan, so this round's courses
        order += now                      # do not unlock anything until the next round

    print("Yes")
    print(' '.join(map(str, order)))


main()
