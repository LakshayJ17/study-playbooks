# n = how many days (numbered 1 to n), m = how many busy days are listed,
# cancels = how many busy days we may cancel (at most)
n, m, cancels = map(int, input().split())
days = list(map(int, input().split()))       # the busy days, as given (any order, may repeat)

busy = sorted(set(days))                     # busy days, sorted, each day only once

if cancels >= len(busy):
    print(n)                                 # we can cancel every busy day: all n days are free
else:
    # walls: day 0 and day n + 1 act like extra busy days at both ends
    walls = [0] + busy + [n + 1]

    best = 0
    # cancel the `cancels` busy days just after walls[i]; the next wall left standing is walls[i + cancels + 1]
    for i in range(len(walls) - cancels - 1):
        free = walls[i + cancels + 1] - walls[i] - 1   # days strictly between the two walls
        best = max(best, free)

    print(best)
