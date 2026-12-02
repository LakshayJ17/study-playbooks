# Another way: walk the line from the right by hand, cutting out each word without split()
line = input()                    # the whole line, spaces too

backwards = []                    # the words from last to first
i = len(line) - 1                 # i = the position we are looking at, moving left
while i >= 0:
    if line[i] == ' ':
        i -= 1                    # a space between words: skip it
        continue
    end = i                       # the position of the last letter of a word
    while i >= 0 and line[i] != ' ':
        i -= 1                    # walk left until the space before the word (or past the start)
    backwards.append(line[i + 1:end + 1])    # the word runs from position i + 1 to position end

print(' '.join(backwards))
