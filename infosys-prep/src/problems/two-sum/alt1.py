from bisect import bisect_left, bisect_right

n, target = map(int, input().split())
cards = sorted(map(int, input().split()))     # after sorting, equal values sit side by side

pairs = 0
for i in range(n):
    partner = target - cards[i]
    # Count the copies of 'partner' to the RIGHT of position i (so no pair is counted twice).
    # bisect_left gives the first position holding 'partner', bisect_right the position just after the last one.
    first = bisect_left(cards, partner, i + 1)
    after_last = bisect_right(cards, partner, i + 1)
    pairs += after_last - first

print(pairs)
