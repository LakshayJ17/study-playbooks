n = int(input())                              # n = how many houses
orders = list(map(int, input().split()))      # orders[i] > 0: house i buys that many bottles; < 0: it sells

buyer = 0       # the leftmost house that still wants to buy
seller = 0      # the leftmost house that still has bottles to sell
work = 0
while True:
    while buyer < n and orders[buyer] <= 0:
        buyer += 1
    while seller < n and orders[seller] >= 0:
        seller += 1
    if buyer == n or seller == n:
        break                                        # everyone is served (buying and selling balance)
    moved = min(orders[buyer], -orders[seller])      # bottles carried from the seller to the buyer
    work += moved * abs(buyer - seller)              # each bottle walks |buyer - seller| gaps
    orders[buyer] -= moved                           # the buyer needs fewer now
    orders[seller] += moved                          # the seller has fewer left to sell

print(work)
