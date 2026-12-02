word = input().strip()
n = len(word)                    # n = how many letters

# count[letter] = how many tiles of that letter are still free (letter 0 is 'a', 1 is 'b', ...)
count = [0] * 26
for tile in word:
    count[ord(tile) - ord('a')] += 1
path = []                        # letters placed so far, left to right
words = []                       # finished words


def build():
    # base case: all n letters are placed
    if len(path) == n:
        words.append(''.join(path))
        return
    for letter in range(26):     # try a to z in order, so the words come out in dictionary order
        if count[letter] == 0:
            continue             # no free tile with this letter
        count[letter] -= 1       # choose this letter for the next spot
        path.append(chr(ord('a') + letter))
        build()                  # fill the remaining letters in every possible way
        path.pop()               # un-choose (the backtrack)
        count[letter] += 1


build()
print('\n'.join(words))          # up to 40,320 lines, printed in one go
