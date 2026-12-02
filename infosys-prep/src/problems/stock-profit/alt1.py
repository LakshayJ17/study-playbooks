n = int(input())                              # n = how many days
prices = list(map(int, input().split()))      # the price on each day, in day order

best = 0          # the best profit so far; not trading at all gives profit 0
sell_today = 0    # the best profit of a trade that sells today (best block of changes ending today)
for i in range(1, n):
    change = prices[i] - prices[i - 1]               # what holding the crate from yesterday to today earns
    sell_today = max(change, sell_today + change)    # buy yesterday (start fresh), or keep the earlier buy
    best = max(best, sell_today)

print(best)
