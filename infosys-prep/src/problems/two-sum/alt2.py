n, target = map(int, input().split())
cards = sorted(map(int, input().split()))     # small values on the left, big values on the right

pairs = 0
left, right = 0, n - 1                         # one pointer at each end
while left < right:
    total = cards[left] + cards[right]
    if total < target:
        left += 1                              # too small: we need a bigger left card
    elif total > target:
        right -= 1                             # too big: we need a smaller right card
    elif cards[left] == cards[right]:
        # every card from left to right shows the same value (half of the target)
        same = right - left + 1
        pairs += same * (same - 1) // 2        # any 2 of these cards make a pair
        break
    else:
        # count the copies of the left value and of the right value
        left_copies = 1
        while cards[left + left_copies] == cards[left]:
            left_copies += 1
        right_copies = 1
        while cards[right - right_copies] == cards[right]:
            right_copies += 1
        pairs += left_copies * right_copies    # each left copy pairs with each right copy
        left += left_copies
        right -= right_copies

print(pairs)
