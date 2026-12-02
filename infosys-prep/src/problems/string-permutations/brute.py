# Brute force: build all n! orders of the tiles, repeats included, then drop repeats and sort
word = input().strip()
n = len(word)                     # n = how many letters

used = [False] * n                # used[i] is True while tile i (word[i]) is in path
path = []                         # letters placed so far
found = set()                     # a set keeps only one copy of each word


def build():
    if len(path) == n:            # all n tiles placed: one order
        found.add(''.join(path))
        return
    for i in range(n):            # any free tile can go next (no skip rule)
        if not used[i]:
            used[i] = True
            path.append(word[i])
            build()
            path.pop()
            used[i] = False


build()
words = sorted(found)             # dictionary order
print('\n'.join(words))
