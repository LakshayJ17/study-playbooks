import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)

    start, best = 0, 1             # the best palindrome so far is s[start : start + best]
    for c in range(n):             # c = the centre
        for k in range(2):         # k = 0: odd length, centred on s[c]; k = 1: even length, centred between s[c] and s[c+1]
            lo, hi = c, c + k
            while lo >= 0 and hi < n and s[lo] == s[hi]:   # both ends match: grow one step on each side
                lo -= 1
                hi += 1
            # the loop stopped one step too far on each side, so the palindrome is s[lo+1 .. hi-1]
            if hi - lo - 1 > best:         # strictly longer only, so a tie keeps the earlier start
                best = hi - lo - 1
                start = lo + 1

    print(s[start:start + best])


main()
