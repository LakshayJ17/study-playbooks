import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # give each different value a rank 1, 2, 3, ... (smallest value = rank 1)
    vals = sorted(set(a))
    rank = {v: r + 1 for r, v in enumerate(vals)}
    m = len(vals)
    tree = [0] * (m + 1)                  # Fenwick tree: counts how many numbers of each rank we have seen

    def add(r):                           # one more number with rank r
        while r <= m:
            tree[r] += 1
            r += r & -r

    def query(r):                         # how many seen numbers have rank 1..r
        total = 0
        while r > 0:
            total += tree[r]
            r -= r & -r
        return total

    inv = 0
    for i in range(n):                    # walk left to right; i numbers are already in the tree
        r = rank[a[i]]
        not_bigger = query(r)             # earlier numbers that are <= a[i]
        inv += i - not_bigger             # the rest of the earlier numbers are bigger: inversions
        add(r)

    print(inv)


main()
