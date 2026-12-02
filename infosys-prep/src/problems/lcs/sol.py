import sys


def lcs_length(first, second):
    # The loops sit inside a function because Python runs them about 3 times faster there
    # than at the top level (the big test has 5,000 x 5,000 cells).
    m, n = len(first), len(second)    # m, n = how many letters in each string

    # longest[i][j] = length of the longest common subsequence of
    # the first i letters of `first` and the first j letters of `second`.
    # Row 0 and column 0 stay 0: an empty part has nothing in common.
    longest = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if first[i - 1] == second[j - 1]:                        # the last letters match
                longest[i][j] = longest[i - 1][j - 1] + 1            # up-left + 1
            else:
                longest[i][j] = max(longest[i - 1][j], longest[i][j - 1])   # bigger of up and left
    return longest[m][n]


# The two strings may be on one line or on two lines, so we read every word of the input at once.
data = sys.stdin.read().split()
first, second = data[0], data[1]
print(lcs_length(first, second))
