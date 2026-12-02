# Brute force: build all n! orders of the tiles, repeats included, then drop repeats and sort
import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    used = [False] * n            # used[i] is True while tile i is on the path
    path = []                     # letters placed so far
    words = set()                 # a set keeps only one copy of each word

    def solve():
        if len(path) == n:        # all n tiles placed: one order
            words.add(''.join(path))
            return
        for i in range(n):        # any free tile can go in the next place (no skip rule)
            if not used[i]:
                used[i] = True
                path.append(s[i])
                solve()
                path.pop()
                used[i] = False

    solve()
    out = sorted(words)           # dictionary order
    sys.stdout.write('\n'.join(out) + '\n')


main()
