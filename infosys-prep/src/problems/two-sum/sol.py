n, target = map(int, input().split())        # n = how many cards
cards = list(map(int, input().split()))       # the number on each card

# seen[value] = how many cards showing this value we have already walked past
seen = {}
pairs = 0

for card in cards:
    partner = target - card                   # the value that would complete this card to the target
    pairs += seen.get(partner, 0)             # every earlier card showing 'partner' makes one pair with this card
    seen[card] = seen.get(card, 0) + 1        # only now add this card, so it can never pair with itself

print(pairs)
