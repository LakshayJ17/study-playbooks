# Brute force: try every buy day with every later sell day
n = int(input())                              # n = how many days
prices = list(map(int, input().split()))      # the price on each day, in day order

best = 0                          # not trading at all gives profit 0
for i in range(n):                # i = position of the buy day
    for j in range(i + 1, n):     # j = position of a later sell day
        best = max(best, prices[j] - prices[i])

print(best)
