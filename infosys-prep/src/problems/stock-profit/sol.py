n = int(input())                              # n = how many days
prices = list(map(int, input().split()))      # the price on each day, in day order

cheapest = prices[0]   # the cheapest price seen so far: the best day to have bought
best = 0               # the best profit so far; not trading at all gives profit 0
for price in prices:   # price = today's price
    # sell today, having bought on the cheapest earlier day
    best = max(best, price - cheapest)
    # today may become the cheapest day to buy for a later sale
    cheapest = min(cheapest, price)

print(best)
