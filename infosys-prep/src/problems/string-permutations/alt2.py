import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = len(s)

    count = [0] * 26                 # count[c] = how many tiles of letter c are still free (c = 0 for 'a')
    for ch in s:
        count[ord(ch) - ord('a')] += 1
    path = []                        # letters placed so far, left to right
    out = []                         # finished arrangements

    def solve():
        # base case: all n letters are placed
        if len(path) == n:
            out.append(''.join(path))
            return
        for c in range(26):          # try the letters a to z, so the words come out in dictionary order
            if count[c] == 0:
                continue             # no free tile with this letter
            count[c] -= 1            # choose letter c for the next place
            path.append(chr(ord('a') + c))
            solve()                  # explore every way to fill the remaining places
            path.pop()               # un-choose (the backtrack)
            count[c] += 1

    solve()
    # up to 40,320 lines: join them and write once (many print calls are slow)
    sys.stdout.write('\n'.join(out) + '\n')


main()
