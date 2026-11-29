import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]

    last = {}     # letter -> the last place where we saw it
    left = 0      # the window is s[left .. right]
    best = 0
    for right in range(len(s)):
        ch = s[right]
        if ch in last:
            # jump left just past the old copy of ch, but never move left backwards
            left = max(left, last[ch] + 1)
        last[ch] = right                      # remember where ch was seen most recently
        best = max(best, right - left + 1)    # no repeats now, so measure the window

    print(best)


main()
