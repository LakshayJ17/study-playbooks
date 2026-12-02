n, target = map(int, input().split())          # n = how many days
profits = list(map(int, input().split()))      # the profit of each day (a loss is negative)

# seen[t] = how many times the running total t has appeared so far.
# The 0 stands for "before day 1": it lets a stretch start on the very first day.
seen = {0: 1}
total = 0       # total of all days up to and including today
count = 0       # stretches found so far
for profit in profits:
    total += profit
    # a stretch ending today adds up to target exactly when the total just before it was total - target
    before = total - target
    count += seen.get(before, 0)
    seen[total] = seen.get(total, 0) + 1     # only now store today's total, for later days

print(count)
