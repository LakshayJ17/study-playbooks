word = input().strip()

# one pass: remember where each character first appears, and how often it appears
first_seen = {}                         # first_seen[letter] = position where it first appears
count = {}
for i, letter in enumerate(word):       # i = position, letter = the character there
    if letter not in first_seen:
        first_seen[letter] = i
    count[letter] = count.get(letter, 0) + 1

# among characters with count 1, the answer is the one that appeared earliest
best = -1                               # position in the word of the answer so far (-1 = none yet)
for letter in count:
    if count[letter] == 1 and (best == -1 or first_seen[letter] < best):
        best = first_seen[letter]

print(word[best] if best != -1 else -1)
