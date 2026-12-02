word = input().strip()
# sort first: equal letters sit side by side, and the words come out in dictionary order
letters = sorted(word)           # each letter is a "tile"; tile i is letters[i]
n = len(letters)                 # n = how many letters

used = [False] * n               # used[i] is True while tile i is in path
path = []                        # letters placed so far, left to right
words = []                       # finished words


def build():
    # base case: all n letters are placed
    if len(path) == n:
        words.append(''.join(path))
        return
    for i in range(n):
        if used[i]:
            continue             # this tile is already in path
        # skip rule: same letter as the tile before it, and that tile is still free
        if i > 0 and letters[i] == letters[i - 1] and not used[i - 1]:
            continue
        used[i] = True           # choose tile i for the next letter
        path.append(letters[i])
        build()                  # fill the remaining letters in every possible way
        path.pop()               # un-choose (the backtrack)
        used[i] = False


build()
print('\n'.join(words))          # up to 40,320 lines, printed in one go
