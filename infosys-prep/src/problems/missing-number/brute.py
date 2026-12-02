# Brute force: for each value 1 to n, search the whole list of cards for it
import sys

# The numbers may wrap onto several lines (and there are none when n = 1), so read them all at once.
numbers = list(map(int, sys.stdin.read().split()))
n = numbers[0]                     # the cards were numbered 1 to n
cards = numbers[1:n]               # the n - 1 cards that are left

for value in range(1, n + 1):      # try every value from 1 to n
    found = False
    for card in cards:             # search the whole list for this value
        if card == value:
            found = True
            break
    if not found:
        print(value)               # the first value we cannot find is the lost card
        break
