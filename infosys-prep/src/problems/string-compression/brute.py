# Brute force: count the run at the front of the word, write it, cut it off, repeat
word = input().strip()                         # the word to compress

compressed = []
while word:                                    # until no letters are left
    count = 1                                  # how many copies of word[0] stand at the front
    while count < len(word) and word[count] == word[0]:
        count += 1
    compressed.append(word[0] + str(count))    # the letter and its run length
    word = word[count:]                        # cut the run off (this copies the rest of the word)

print(''.join(compressed))
