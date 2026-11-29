import sys

sys.setrecursionlimit(20000)   # the recursion goes n calls deep


def main():
    data = sys.stdin.read().split()
    n, W = int(data[0]), int(data[1])
    wt = list(map(int, data[2:2 + n]))
    val = list(map(int, data[2 + n:2 + 2 * n]))

    # memo[i][w] = best value from items i .. n-1 with room w; -1 means "not worked out yet"
    memo = [[-1] * (W + 1) for _ in range(n)]

    def best(i, w):
        if i == n:                      # no items left to decide
            return 0
        if memo[i][w] != -1:            # already solved: reuse it
            return memo[i][w]
        result = best(i + 1, w)         # leave item i
        if wt[i] <= w:                  # take item i, if it fits
            result = max(result, val[i] + best(i + 1, w - wt[i]))
        memo[i][w] = result
        return result

    print(best(0, W))


main()
