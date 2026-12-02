import sys

sys.setrecursionlimit(20000)   # the recursion goes n calls deep

n, capacity = map(int, input().split())      # n = how many items
weights = list(map(int, input().split()))
values = list(map(int, input().split()))

# memo[i][room] = best value from items i .. n-1 with this much room; -1 means "not worked out yet"
memo = [[-1] * (capacity + 1) for _ in range(n)]


def best_from(i, room):
    if i == n:                      # no items left to decide
        return 0
    if memo[i][room] != -1:         # already solved: reuse it
        return memo[i][room]
    result = best_from(i + 1, room)                 # leave item i
    if weights[i] <= room:                          # take item i, if it fits
        result = max(result, values[i] + best_from(i + 1, room - weights[i]))
    memo[i][room] = result
    return result


print(best_from(0, capacity))
