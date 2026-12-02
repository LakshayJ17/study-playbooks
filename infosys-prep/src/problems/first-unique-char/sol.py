word = input().strip()                  # one word, no spaces

# pass 1: count[letter] = how many times this character appears in the whole word
count = {}
for letter in word:
    count[letter] = count.get(letter, 0) + 1

# pass 2: walk the word again, in word order; the first character with count 1 wins
answer = -1                             # stays -1 if every character repeats
for letter in word:
    if count[letter] == 1:
        answer = letter
        break

print(answer)
