import sys

NEG = -10**9   # stands for "impossible": far below any real total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    gifts = list(map(int, data[2:2 + n]))

    if k > n:                       # cannot make k non-empty boxes
        print(-1)
        return

    # prev[i] = position of the previous gift with the same type as gift i (-1 = none)
    prev, last = [], {}
    for i in range(n):
        prev.append(last.get(gifts[i], -1))
        last[gifts[i]] = i

    # segment tree over box starts j = 0 .. n-1; tree[node] = largest value in its range
    tree, lazy = [0] * (4 * n), [0] * (4 * n)   # lazy[node] = +1s added to the whole range

    def build(node, lo, hi, row):
        lazy[node] = 0
        if lo == hi:
            tree[node] = row[lo]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid, row)
        build(2 * node + 1, mid + 1, hi, row)
        tree[node] = max(tree[2 * node], tree[2 * node + 1])

    def add(node, lo, hi, l, r):    # add 1 to every value in positions l .. r
        if r < lo or hi < l:
            return
        if l <= lo and hi <= r:
            tree[node] += 1
            lazy[node] += 1
            return
        mid = (lo + hi) // 2
        add(2 * node, lo, mid, l, r)
        add(2 * node + 1, mid + 1, hi, l, r)
        tree[node] = max(tree[2 * node], tree[2 * node + 1]) + lazy[node]

    def query(node, lo, hi, l, r):  # largest value in positions l .. r
        if r < lo or hi < l:
            return NEG
        if l <= lo and hi <= r:
            return tree[node]
        mid = (lo + hi) // 2
        return max(query(2 * node, lo, mid, l, r), query(2 * node + 1, mid + 1, hi, l, r)) + lazy[node]

    row = [0] + [NEG] * n           # row = dp[b - 1]; with 0 boxes only "0 gifts" is possible
    for b in range(1, k + 1):
        # value at j = dp[b-1][j] + distinct(j .. i-1); before any gift the last box is empty
        build(1, 0, n - 1, row)
        cur = [NEG] * (n + 1)       # cur = dp[b]
        for i in range(1, n + 1):
            # gift i-1 is a new type for every box start j after its previous copy
            add(1, 0, n - 1, prev[i - 1] + 1, i - 1)
            if i >= b:
                best = query(1, 0, n - 1, b - 1, i - 1)
                if best >= 0:
                    cur[i] = best
        row = cur

    print(row[n])


main()
