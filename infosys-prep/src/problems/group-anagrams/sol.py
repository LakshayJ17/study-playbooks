import sys

# The words may sit on one line or one per line, so we read every word of the input at once.
data = sys.stdin.read().split()
n = int(data[0])                       # n = how many words
words = data[1:1 + n]

# groups[key] = the list of words whose sorted letters equal key, in input order
groups = {}
for word in words:
    key = ''.join(sorted(word))        # anagrams give the same key: "eat", "tea", "ate" all give "aet"
    if key not in groups:
        groups[key] = []               # a new group; a dict remembers the order keys were added
    groups[key].append(word)

# groups in the order their first word appeared; words inside a group in input order
for group in groups.values():
    print(' '.join(group))
