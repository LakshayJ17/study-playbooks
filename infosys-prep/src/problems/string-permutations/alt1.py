word = input().strip()
letters = sorted(word)           # the smallest word: its letters in sorted order
n = len(letters)                 # n = how many letters
words = [''.join(letters)]

while True:
    # step 1: from the right, find the first position i with letters[i] < letters[i + 1]
    i = n - 2
    while i >= 0 and letters[i] >= letters[i + 1]:
        i -= 1
    if i < 0:
        break                    # the letters only go down: this was the last word
    # step 2: from the right, find the first position j with letters[j] > letters[i], and swap them
    j = n - 1
    while letters[j] <= letters[i]:
        j -= 1
    letters[i], letters[j] = letters[j], letters[i]
    # step 3: reverse the part after i, so that part becomes as small as possible
    letters[i + 1:] = letters[i + 1:][::-1]
    words.append(''.join(letters))

print('\n'.join(words))          # up to 40,320 lines, printed in one go
