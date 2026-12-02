text = input().strip()            # the string of letters

last = {}        # last[letter] = the last position where we saw this letter
left = 0         # the window is text[left .. right]
longest = 0
for right in range(len(text)):
    letter = text[right]
    if letter in last:
        # jump left just past the old copy of this letter, but never move left backwards
        left = max(left, last[letter] + 1)
    last[letter] = right                       # remember where this letter was seen most recently
    longest = max(longest, right - left + 1)   # no repeats now, so measure the window

print(longest)
