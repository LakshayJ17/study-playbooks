import sys

# The numbers may wrap onto several lines (and there are none when n = 1), so read them all at once.
numbers = list(map(int, sys.stdin.read().split()))
n = numbers[0]                     # the cards were numbered 1 to n
cards = numbers[1:n]               # the n - 1 cards that are left

xor = 0
for value in range(1, n + 1):      # mix in every number from 1 to n
    xor ^= value
for card in cards:                 # mix in every card we have: each one cancels its twin from 1..n
    xor ^= card

print(xor)                         # only the lost card has no twin, so it is what is left
