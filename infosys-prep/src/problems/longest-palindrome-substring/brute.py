import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    start, best = 0, 1                 # the best palindrome so far is s[start : start + best]
    for i in range(n):                 # every piece s[i..j]
        for j in range(i, n):
            piece = s[i:j + 1]
            if piece == piece[::-1] and j - i + 1 > best:   # a palindrome, and strictly longer
                best = j - i + 1
                start = i              # a tie never replaces it, so the earliest start is kept

    print(s[start:start + best])


main()
