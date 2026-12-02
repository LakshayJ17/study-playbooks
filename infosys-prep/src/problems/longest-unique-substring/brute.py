import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = len(s)

    best = 0
    for i in range(n):                 # every start
        seen = set()                   # the letters of s[i..j]
        good = True                    # s[i..j] has no repeated letter so far
        for j in range(i, n):          # every end
            if s[j] in seen:
                good = False           # a repeat: this piece and every longer one from i are bad
            seen.add(s[j])
            if good:
                best = max(best, j - i + 1)

    print(best)


main()
