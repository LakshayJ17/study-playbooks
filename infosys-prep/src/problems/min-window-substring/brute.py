import sys


def main():
    data = sys.stdin.read().split()
    s, t = data[0], data[1]

    best_len = len(s) + 1               # longer than any real window: means "nothing found yet"
    best_start = 0
    for left in range(len(s)):          # every start
        need = {}                       # fresh counts of t for this start
        for ch in t:
            need[ch] = need.get(ch, 0) + 1
        missing = len(t)                # how many characters of t are not covered yet
        for right in range(left, len(s)):   # grow the end one character at a time
            ch = s[right]
            if need.get(ch, 0) > 0:
                missing -= 1            # ch was still needed
            need[ch] = need.get(ch, 0) - 1
            if missing == 0:            # s[left .. right] covers all of t
                if right - left + 1 < best_len:
                    best_len = right - left + 1
                    best_start = left
                break                   # longer pieces from this start are never shorter

    if best_len > len(s):
        print(-1)
    else:
        print(s[best_start:best_start + best_len])


main()
