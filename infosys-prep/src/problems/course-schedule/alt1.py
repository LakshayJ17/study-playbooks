import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pre = [[] for _ in range(n)]      # pre[v] = the prerequisites of course v
    for e in range(m):
        u, v = int(data[2 + 2 * e]), int(data[3 + 2 * e])
        pre[v].append(u)              # u must come before v
    sys.setrecursionlimit(30000)      # a chain of prerequisites can be n = 10^4 calls deep

    colour = [0] * n                  # 0 = not visited, 1 = on the current path, 2 = finished
    level = [0] * n                   # level[v] = the round in which v can be taken

    def visit(v):                     # returns False if a cycle is found
        colour[v] = 1
        best = 0                      # the latest round among v's prerequisites
        for u in pre[v]:
            if colour[u] == 1:
                return False          # u is still on the current path: we walked in a circle
            if colour[u] == 0 and not visit(u):
                return False
            best = max(best, level[u])
        level[v] = best + 1           # v comes one round after its latest prerequisite
        colour[v] = 2
        return True

    for v in range(n):
        if colour[v] == 0 and not visit(v):
            print("No")
            return

    order = sorted(range(n), key=lambda v: (level[v], v))   # round by round, smaller numbers first
    print("Yes")
    print(' '.join(map(str, order)))


main()
