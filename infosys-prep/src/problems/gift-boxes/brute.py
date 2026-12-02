# Brute force: try every way to place the k - 1 cuts, counting the different types in each box from scratch


def best_total(start, boxes):
    # the best total when gifts[start:] must go into exactly 'boxes' boxes, trying every cut (no table)
    if boxes == 1:
        return len(set(gifts[start:]))            # the last box takes every gift that is left
    best = -1
    for end in range(start + 1, n - boxes + 2):   # this box is gifts[start:end]; later boxes keep at least one gift each
        here = len(set(gifts[start:end]))         # different types in this box, counted from scratch
        best = max(best, here + best_total(end, boxes - 1))
    return best


n, k = map(int, input().split())                  # n = how many gifts, k = how many boxes
gifts = list(map(int, input().split()))

if k > n:
    print(-1)                                     # k boxes cannot all get a gift
else:
    print(best_total(0, k))
