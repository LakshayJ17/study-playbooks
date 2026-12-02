import sys

# The numbers may wrap onto several lines (and there are none when n = 1), so read them all at once.
numbers = list(map(int, sys.stdin.read().split()))
n = numbers[0]                     # the cards were numbered 1 to n
cards = numbers[1:n]               # the n - 1 cards that are left

full = n * (n + 1) // 2            # 1 + 2 + ... + n: the total if no card were lost
total = 0                          # the total of the cards we have
for card in cards:
    total += card

print(full - total)                # the gap between the two totals is the lost card
