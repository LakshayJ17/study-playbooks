line = input()                    # the whole line, spaces too
words = line.split()              # split() with no argument cuts at every run of spaces and drops empty pieces

backwards = []                    # the words from last to first
for i in range(len(words) - 1, -1, -1):   # i = position of a word, from the last one back to 0
    backwards.append(words[i])

print(' '.join(backwards))        # exactly one space between words, none at the ends
