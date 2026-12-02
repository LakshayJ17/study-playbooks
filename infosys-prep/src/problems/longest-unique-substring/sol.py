text = input().strip()            # the string of letters

count = {}       # count[letter] = how many times this letter is inside the window right now
left = 0         # the window is text[left .. right]
longest = 0      # the longest window with no repeats seen so far
for right in range(len(text)):
    letter = text[right]
    count[letter] = count.get(letter, 0) + 1   # grow: the new letter comes in on the right
    while count[letter] > 1:                   # this letter is now in the window twice
        count[text[left]] -= 1                 # shrink: the leftmost letter leaves
        left += 1
    longest = max(longest, right - left + 1)   # no repeats now, so measure the window

print(longest)
