import sys

sys.setrecursionlimit(30000)   # the recursion can go m + n calls deep

# The two strings may be on one line or on two lines, so we read every word of the input at once.
data = sys.stdin.read().split()
first, second = data[0], data[1]
m, n = len(first), len(second)        # m, n = how many letters in each string

# memo[i][j] = LCS length of the first i letters of first and the first j of second; -1 = not worked out yet
memo = [[-1] * (n + 1) for _ in range(m + 1)]


def longest_common(i, j):
    if i == 0 or j == 0:              # an empty part has nothing in common
        return 0
    if memo[i][j] != -1:              # already solved: reuse it
        return memo[i][j]
    if first[i - 1] == second[j - 1]:     # last letters match: use them
        result = longest_common(i - 1, j - 1) + 1
    else:                                 # drop the last letter of first, or the last of second
        result = max(longest_common(i - 1, j), longest_common(i, j - 1))
    memo[i][j] = result
    return result


print(longest_common(m, n))
