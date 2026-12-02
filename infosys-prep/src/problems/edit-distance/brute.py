import sys


def edits(a, b, i, j):
    # fewest edits to turn the first i letters of a into the first j letters of b (no table)
    if i == 0:
        return j                                  # insert all j letters into an empty word
    if j == 0:
        return i                                  # delete all i letters
    if a[i - 1] == b[j - 1]:
        return edits(a, b, i - 1, j - 1)          # same last letter: no edit needed
    replace = edits(a, b, i - 1, j - 1)           # replace a's letter with b's letter
    delete = edits(a, b, i - 1, j)                # delete a's letter
    insert = edits(a, b, i, j - 1)                # insert b's letter
    return 1 + min(replace, delete, insert)


def main():
    data = sys.stdin.read().split()
    a, b = data[0], data[1]
    print(edits(a, b, len(a), len(b)))


main()
