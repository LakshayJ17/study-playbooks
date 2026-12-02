IMPOSSIBLE = -10**9                       # far below any real total

n, k = map(int, input().split())
gifts = list(map(int, input().split()))

# previous[i] = position of the previous gift with the same type as gift i (-1 = none)
previous, last_seen = [], {}
for i in range(n):
    previous.append(last_seen.get(gifts[i], -1))
    last_seen[gifts[i]] = i

# segment tree over the box starts j = 0 .. n-1
# tree[node] = the largest value in its range; lazy[node] = +1s added to its whole range
tree, lazy = [0] * (4 * n), [0] * (4 * n)


def build(node, low, high, row):
    lazy[node] = 0
    if low == high:
        tree[node] = row[low]
        return
    mid = (low + high) // 2
    build(2 * node, low, mid, row)
    build(2 * node + 1, mid + 1, high, row)
    tree[node] = max(tree[2 * node], tree[2 * node + 1])


def add(node, low, high, left, right):    # add 1 to every value at positions left .. right
    if right < low or high < left:
        return
    if left <= low and high <= right:
        tree[node] += 1
        lazy[node] += 1
        return
    mid = (low + high) // 2
    add(2 * node, low, mid, left, right)
    add(2 * node + 1, mid + 1, high, left, right)
    tree[node] = max(tree[2 * node], tree[2 * node + 1]) + lazy[node]


def largest(node, low, high, left, right):   # the largest value at positions left .. right
    if right < low or high < left:
        return IMPOSSIBLE
    if left <= low and high <= right:
        return tree[node]
    mid = (low + high) // 2
    return max(largest(2 * node, low, mid, left, right),
               largest(2 * node + 1, mid + 1, high, left, right)) + lazy[node]


answer = -1                               # stays -1 if k > n
if k <= n:
    row = [0] + [IMPOSSIBLE] * n          # row = most[used - 1]; with 0 boxes only "0 gifts" is possible
    for used in range(1, k + 1):
        # value at start j = most[used-1][j] + different types in gifts j .. i-1; the last box starts empty
        build(1, 0, n - 1, row)
        new_row = [IMPOSSIBLE] * (n + 1)  # new_row = most[used]
        for i in range(1, n + 1):
            # gift i-1 is a new type for every box start j after its previous copy
            add(1, 0, n - 1, previous[i - 1] + 1, i - 1)
            if i >= used:
                best = largest(1, 0, n - 1, used - 1, i - 1)
                if best >= 0:
                    new_row[i] = best
        row = new_row
    answer = row[n]

print(answer)
