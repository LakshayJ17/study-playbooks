import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]

    count = {}    # letter -> how many times it is inside the window right now
    left = 0      # the window is s[left .. right]
    best = 0
    for right in range(len(s)):
        ch = s[right]
        count[ch] = count.get(ch, 0) + 1      # grow: the new letter comes in on the right
        while count[ch] > 1:                  # ch is now in the window twice
            count[s[left]] -= 1               # shrink: the leftmost letter leaves
            left += 1
        best = max(best, right - left + 1)    # no repeats now, so measure the window

    print(best)


main()
