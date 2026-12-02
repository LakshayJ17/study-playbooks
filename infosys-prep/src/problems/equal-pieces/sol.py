from math import gcd

text = input().strip()              # the string of letters

# count[letter] = how many times this letter appears
count = {}
for letter in text:
    count[letter] = count.get(letter, 0) + 1

# every piece needs the same share of each letter,
# so the number of pieces must divide every count
pieces = 0
for times in count.values():
    pieces = gcd(pieces, times)     # gcd(0, times) = times, so this starts correctly

print(pieces)
