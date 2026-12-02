# Brute force: plain recursion on the last letters, trying all three edits at every mismatch (no table)
import sys


def edits(i, j):
    # the fewest edits to turn the first i letters of source into the first j letters of target
    if i == 0:
        return j                                  # insert all j letters into an empty word
    if j == 0:
        return i                                  # delete all i letters
    if source[i - 1] == target[j - 1]:
        return edits(i - 1, j - 1)                # same last letter: no edit needed
    replace = edits(i - 1, j - 1)                 # replace the last letter of source with target's
    delete = edits(i - 1, j)                      # delete the last letter of source
    insert = edits(i, j - 1)                      # insert the last letter of target
    return 1 + min(replace, delete, insert)


# the two words may come on one line or on two lines, so read all the words at once
source, target = sys.stdin.read().split()
print(edits(len(source), len(target)))
