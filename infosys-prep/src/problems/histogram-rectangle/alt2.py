import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    # low[k][i] = index of the shortest bar among the 2^k bars that start at index i
    low = [list(range(n))]
    k = 1
    while (1 << k) <= n:
        prev, half = low[k - 1], 1 << (k - 1)
        row = []
        for i in range(n - (1 << k) + 1):
            a, b = prev[i], prev[i + half]       # two halves of length 2^(k-1)
            row.append(a if h[a] <= h[b] else b)
        low.append(row)
        k += 1

    def shortest(lo, hi):                        # index of the shortest bar in lo..hi, in two lookups
        k = (hi - lo + 1).bit_length() - 1       # the largest power of two that fits in the block
        a, b = low[k][lo], low[k][hi - (1 << k) + 1]
        return a if h[a] <= h[b] else b

    best = 0
    todo = [(0, n - 1)]                          # blocks still to solve (a list, not recursion)
    while todo:
        lo, hi = todo.pop()
        if lo > hi:
            continue
        m = shortest(lo, hi)
        # a rectangle that covers bar m is at most h[m] tall, so the best one is the full block
        area = h[m] * (hi - lo + 1)
        if area > best:
            best = area
        # any other rectangle avoids bar m, so it lies wholly on its left or wholly on its right
        todo.append((lo, m - 1))
        todo.append((m + 1, hi))

    print(best)


main()
