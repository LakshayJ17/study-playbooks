n = int(input())                       # n = how many houses
# money[i] = the money in house i (when n = 0 there is no second line, so we do not read it)
money = list(map(int, input().split())) if n > 0 else []

if n == 0:
    print(0)                           # no houses, nothing to take
else:
    # best[i] = the most money we can take from houses 0..i, never robbing two neighbours
    best = [0] * n
    best[0] = money[0]                         # base: one house, rob it
    if n > 1:
        best[1] = max(money[0], money[1])      # base: two neighbours, rob the richer one

    for i in range(2, n):
        skip = best[i - 1]                     # leave house i: keep the best from houses 0..i-1
        rob = best[i - 2] + money[i]           # rob house i: house i-1 must stay untouched
        best[i] = max(skip, rob)

    print(best[n - 1])                         # the answer uses all the houses
