# Brute force: compare each word that has no group yet with every later word.
import sys


def same_letters(first, second):
    # anagrams have the same count of every letter a..z
    counts = [0] * 26
    for letter in first:
        counts[ord(letter) - ord('a')] += 1      # +1 for each letter of the first word
    for letter in second:
        counts[ord(letter) - ord('a')] -= 1      # -1 for each letter of the second word
    return all(count == 0 for count in counts)   # every letter cancelled out


# The words may sit on one line or one per line, so we read every word of the input at once.
data = sys.stdin.read().split()
n = int(data[0])                       # n = how many words
words = data[1:1 + n]

used = [False] * n                     # used[j] = True once word j has a group
for i in range(n):
    if used[i]:
        continue
    group = [words[i]]                 # word i starts a new group
    used[i] = True
    for j in range(i + 1, n):          # compare it with every later word that has no group
        if not used[j] and same_letters(words[i], words[j]):
            group.append(words[j])
            used[j] = True
    print(' '.join(group))
