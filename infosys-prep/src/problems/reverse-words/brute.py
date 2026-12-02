# Brute force: take the words from the left and glue each one to the FRONT of the answer
line = input()                    # the whole line, spaces too
words = line.split()              # cut at every run of spaces

answer = ""
for word in words:                # the words from left to right
    if answer == "":
        answer = word             # the first word
    else:
        answer = word + " " + answer   # glue in front: this copies the whole answer so far

print(answer)
