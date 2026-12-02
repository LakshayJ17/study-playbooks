import sys

sys.setrecursionlimit(10000)          # the calls can go m + n = 2000 deep

# the two words may come on one line or on two lines, so read all the words at once
source, target = sys.stdin.read().split()
m, n = len(source), len(target)

# saved[i][j] = the fewest edits to turn the first i letters of source
#               into the first j letters of target; -1 = not worked out yet
saved = [[-1] * (n + 1) for _ in range(m + 1)]


def edits(i, j):
    if i == 0:
        return j                      # insert all j letters into an empty word
    if j == 0:
        return i                      # delete all i letters to get an empty word
    if saved[i][j] != -1:
        return saved[i][j]            # asked before: reuse the saved answer
    if source[i - 1] == target[j - 1]:
        best = edits(i - 1, j - 1)                # same last letter: no edit needed
    else:
        replace = edits(i - 1, j - 1)             # replace the last letter of source with target's
        delete = edits(i - 1, j)                  # delete the last letter of source
        insert = edits(i, j - 1)                  # insert the last letter of target
        best = 1 + min(replace, delete, insert)
    saved[i][j] = best                # save it before returning
    return best


print(edits(m, n))
