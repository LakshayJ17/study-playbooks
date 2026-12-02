n, amount = map(int, input().split())     # n = how many coin values
coins = list(map(int, input().split()))   # the coin values (each can be used any number of times)

TOO_MANY = amount + 1                     # more coins than any real answer needs: means "cannot make it (yet)"
# fewest[value] = the fewest coins that make exactly value
fewest = [TOO_MANY] * (amount + 1)
fewest[0] = 0                             # zero coins make zero

for value in range(1, amount + 1):
    for coin in coins:
        # if this coin is the last one, we first had to make value - coin
        if coin <= value and fewest[value - coin] + 1 < fewest[value]:
            fewest[value] = fewest[value - coin] + 1

if fewest[amount] == TOO_MANY:
    print(-1)                             # no mix of coins makes the amount
else:
    print(fewest[amount])
