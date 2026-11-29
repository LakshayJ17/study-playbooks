import sys


def main():
    data = sys.stdin.read().split()
    a, b = data[0], data[1]
    m, n = len(a), len(b)
    sys.setrecursionlimit(10000)      # the calls can go m + n = 2000 deep

    # memo[i][j] = fewest edits to turn the first i letters of a
    #              into the first j letters of b; -1 = not worked out yet
    memo = [[-1] * (n + 1) for _ in range(m + 1)]

    def edits(i, j):
        if i == 0:
            return j                  # insert all j letters into an empty word
        if j == 0:
            return i                  # delete all i letters to get an empty word
        if memo[i][j] != -1:
            return memo[i][j]         # asked before: reuse the saved answer
        if a[i - 1] == b[j - 1]:
            best = edits(i - 1, j - 1)            # same last letter: no edit needed
        else:
            replace = edits(i - 1, j - 1)         # replace a's letter with b's letter
            delete = edits(i - 1, j)              # delete a's letter
            insert = edits(i, j - 1)              # insert b's letter
            best = 1 + min(replace, delete, insert)
        memo[i][j] = best             # save it before returning
        return best

    print(edits(m, n))


main()
