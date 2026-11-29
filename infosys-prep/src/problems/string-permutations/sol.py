import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    # sort first: equal letters sit side by side, and the output comes out in dictionary order
    letters = sorted(s)
    n = len(letters)

    used = [False] * n           # used[i] is True while letters[i] is on the path
    path = []                    # letters placed so far, left to right
    out = []                     # finished arrangements

    def solve():
        # base case: all n letters are placed
        if len(path) == n:
            out.append(''.join(path))
            return
        for i in range(n):
            if used[i]:
                continue         # this tile is already on the path
            # skip rule: same letter as the tile before it, and that tile is still free
            if i > 0 and letters[i] == letters[i - 1] and not used[i - 1]:
                continue
            used[i] = True       # choose letters[i] for the next place
            path.append(letters[i])
            solve()              # explore every way to fill the remaining places
            path.pop()           # un-choose (the backtrack)
            used[i] = False

    solve()
    # up to 40,320 lines: join them and write once (many print calls are slow)
    sys.stdout.write('\n'.join(out) + '\n')


main()
