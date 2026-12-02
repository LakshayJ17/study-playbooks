import sys


def main():
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    wt = list(map(int, data[2:2 + n]))
    val = list(map(int, data[2 + n:2 + 2 * n]))

    best = 0
    for mask in range(1 << n):         # each mask is one subset: bit i = 1 means "take item i"
        weight = 0
        value = 0
        for i in range(n):
            if (mask >> i) & 1:        # is item i in this subset?
                weight += wt[i]
                value += val[i]
        if weight <= W:                # the subset fits in the bag
            best = max(best, value)

    print(best)


main()
