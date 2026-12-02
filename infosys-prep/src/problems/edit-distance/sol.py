import sys

# the two words may come on one line or on two lines, so read all the words at once
source, target = sys.stdin.read().split()    # turn the word 'source' into the word 'target'
m, n = len(source), len(target)              # m, n = how many letters each word has

# edits[i][j] = the fewest edits to turn the first i letters of source
#               into the first j letters of target
edits = [[0] * (n + 1) for _ in range(m + 1)]
for i in range(m + 1):
    edits[i][0] = i           # delete all i letters to get an empty word
for j in range(n + 1):
    edits[0][j] = j           # insert all j letters into an empty word

for i in range(1, m + 1):
    for j in range(1, n + 1):
        if source[i - 1] == target[j - 1]:
            edits[i][j] = edits[i - 1][j - 1]        # same last letter: no edit needed
        else:
            replace = edits[i - 1][j - 1]  # replace the last letter of source with target's
            delete = edits[i - 1][j]       # delete the last letter of source
            insert = edits[i][j - 1]       # insert the last letter of target
            edits[i][j] = 1 + min(replace, delete, insert)

print(edits[m][n])
