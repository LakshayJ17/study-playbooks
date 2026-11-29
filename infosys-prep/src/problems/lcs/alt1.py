import sys

sys.setrecursionlimit(30000)   # the recursion can go m + n calls deep


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]
    m, n = len(s), len(t)

    # memo[i][j] = LCS length of s[:i] and t[:j]; -1 means "not worked out yet"
    memo = [[-1] * (n + 1) for _ in range(m + 1)]

    def lcs(i, j):
        if i == 0 or j == 0:              # an empty string has nothing in common
            return 0
        if memo[i][j] != -1:              # already solved: reuse it
            return memo[i][j]
        if s[i - 1] == t[j - 1]:          # last characters match: use them
            ans = lcs(i - 1, j - 1) + 1
        else:                             # drop the last of s, or the last of t
            ans = max(lcs(i - 1, j), lcs(i, j - 1))
        memo[i][j] = ans
        return ans

    print(lcs(m, n))


main()
