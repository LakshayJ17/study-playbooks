from bisect import bisect_left

n, target = map(int, input().split())          # n = how many days
profits = list(map(int, input().split()))      # the profit of each day (a loss is negative)

totals = [0] * (n + 1)          # totals[day] = total of days 1..day; totals[0] = 0 stands for "before day 1"
for day in range(1, n + 1):
    totals[day] = totals[day - 1] + profits[day - 1]

# sort the (total, day) pairs: equal totals sit together, in day order
pairs = sorted((totals[day], day) for day in range(n + 1))

count = 0
for day in range(1, n + 1):
    before = totals[day] - target   # a stretch ending on this day starts right after a day whose total is 'before'
    # the pairs (before, earlier day) with earlier day < day sit between these two positions
    count += bisect_left(pairs, (before, day)) - bisect_left(pairs, (before, -1))

print(count)
