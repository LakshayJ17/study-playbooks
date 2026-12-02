word = input().strip()                    # the word to compress
n = len(word)                             # n = how many letters

compressed = []                           # pieces of the answer, joined once at the end
start = 0                                 # where the current run of equal letters starts
while start < n:
    end = start
    while end < n and word[end] == word[start]:   # move end past every letter equal to word[start]
        end += 1
    # now end is on the first different letter (or past the last letter)
    compressed.append(word[start])        # the letter of this run
    compressed.append(str(end - start))   # its length: positions start .. end-1, so end - start letters
    start = end                           # the next run starts where this one stopped

print(''.join(compressed))
