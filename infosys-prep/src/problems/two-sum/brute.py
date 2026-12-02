# Brute force: check every pair of cards
n, target = map(int, input().split())
cards = list(map(int, input().split()))

pairs = 0
for i in range(n):                 # i = position of the left card
    for j in range(i + 1, n):      # j = position of a card to its right
        if cards[i] + cards[j] == target:
            pairs += 1

print(pairs)
