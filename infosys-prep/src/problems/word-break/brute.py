# Brute force: try every dictionary word as the next piece, with no memory
text = input().strip()            # the long word with no spaces
n = int(input())                  # n = how many dictionary words
words = input().split()
m = len(text)                     # m = how many letters in text


def can(start):
    # can the letters from position `start` to the end be cut into words?
    if start == m:
        return True                   # nothing left: the cutting worked
    for word in words:
        if text.startswith(word, start) and can(start + len(word)):
            return True               # this word fits here, and the rest can be cut too
    return False                      # no word works from here


if can(0):
    print("Yes")
else:
    print("No")
