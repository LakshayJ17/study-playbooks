import sys

# The words may sit on one line or one per line, so we read every word of the input at once.
data = sys.stdin.read().split()
n = int(data[0])                       # n = how many words
words = data[1:1 + n]

groups = {}
for word in words:
    counts = [0] * 26                  # counts[0] = how many a's, counts[1] = how many b's, ...
    for letter in word:
        counts[ord(letter) - ord('a')] += 1
    key = tuple(counts)                # anagrams have the same 26 counts (a list cannot be a key, a tuple can)
    if key not in groups:
        groups[key] = []
    groups[key].append(word)

for group in groups.values():
    print(' '.join(group))
