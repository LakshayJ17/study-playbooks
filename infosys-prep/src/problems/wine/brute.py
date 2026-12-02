# Brute force: carry one bottle at a time, from the leftmost seller to the leftmost buyer
n = int(input())                              # n = how many houses
orders = list(map(int, input().split()))      # orders[i] > 0: house i buys that many bottles; < 0: it sells

work = 0
while True:
    buyer = 0
    while buyer < n and orders[buyer] <= 0:   # the leftmost house that still wants a bottle
        buyer += 1
    if buyer == n:
        break                                 # nobody wants bottles any more
    seller = 0
    while orders[seller] >= 0:                # the leftmost house that still has a bottle to sell
        seller += 1
    orders[buyer] -= 1                        # one bottle walks from the seller to the buyer
    orders[seller] += 1
    work += abs(buyer - seller)               # it crosses |buyer - seller| gaps

print(work)
