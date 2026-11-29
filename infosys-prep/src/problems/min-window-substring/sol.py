import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]

    need = {}                       # need[ch] = how many more ch the window still needs (below 0 = spare copies)
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing = len(t)                # how many characters of t the window does not cover yet

    left = 0
    best_len = len(s) + 1           # longer than any real window: means "nothing found yet"
    best_start = 0
    for right in range(len(s)):
        ch = s[right]
        if need.get(ch, 0) > 0:
            missing -= 1            # ch was still needed, so one fewer is missing
        need[ch] = need.get(ch, 0) - 1
        while missing == 0:         # s[left .. right] covers all of t: record it, then try to shrink
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            gone = s[left]
            need[gone] += 1         # gone leaves the window
            if need[gone] > 0:
                missing += 1        # we just gave away a character that t needs
            left += 1

    if best_len > len(s):
        print(-1)
    else:
        print(s[best_start:best_start + best_len])


main()
