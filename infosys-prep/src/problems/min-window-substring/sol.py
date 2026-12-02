text = input().strip()                    # the long text
target = input().strip()                  # the letters the window must contain

wanted = {}                               # wanted[letter] = how many more copies the window still needs (below 0 = spare copies)
for letter in target:
    wanted[letter] = wanted.get(letter, 0) + 1
missing = len(target)                     # how many letters of target the window does not cover yet

left = 0
best_len = len(text) + 1                  # longer than any real window: means "nothing found yet"
best_start = 0
for right in range(len(text)):
    letter = text[right]                  # this letter comes into the window
    if wanted.get(letter, 0) > 0:
        missing -= 1                      # the window was short of it, so one fewer is missing
    wanted[letter] = wanted.get(letter, 0) - 1
    while missing == 0:                   # text[left .. right] covers all of target: record it, then try to shrink
        if right - left + 1 < best_len:
            best_len = right - left + 1
            best_start = left
        leaving = text[left]              # this letter leaves the window from the left
        wanted[leaving] += 1
        if wanted[leaving] > 0:
            missing += 1                  # we just gave away a letter that target needs
        left += 1

if best_len > len(text):
    print(-1)
else:
    print(text[best_start:best_start + best_len])
