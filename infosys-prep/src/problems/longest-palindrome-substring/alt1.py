import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    pal = [[False] * n for _ in range(n)]     # pal[i][j] is True when s[i..j] is a palindrome
    for i in range(n):
        pal[i][i] = True                      # one letter is always a palindrome
    start, best = 0, 1
    for length in range(2, n + 1):            # short pieces first, so pal[i+1][j-1] is ready when needed
        for i in range(n - length + 1):       # i from left to right, so a tie keeps the earlier start
            j = i + length - 1
            # s[i..j] is a palindrome when its two ends match and the inside s[i+1..j-1] is one
            if s[i] == s[j] and (length == 2 or pal[i + 1][j - 1]):
                pal[i][j] = True
                if length > best:
                    best = length
                    start = i

    print(s[start:start + best])


main()
