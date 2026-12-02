import sys


def best_total(gifts, start, boxes):
    # best total when gifts[start:] must go into exactly `boxes` boxes, trying every cut (no table)
    n = len(gifts)
    if boxes == 1:
        return len(set(gifts[start:]))            # the last box takes every gift that is left
    best = -1
    for end in range(start + 1, n - boxes + 2):   # this box is gifts[start:end]; later boxes keep at least one gift each
        here = len(set(gifts[start:end]))         # different types in this box, counted from scratch
        best = max(best, here + best_total(gifts, end, boxes - 1))
    return best


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    gifts = list(map(int, data[2:2 + n]))

    if k > n:                                     # cannot make k non-empty boxes
        print(-1)
        return
    print(best_total(gifts, 0, k))


main()
