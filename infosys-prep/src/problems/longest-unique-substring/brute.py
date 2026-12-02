# Brute force: try every block text[i..j], keeping a set of the letters seen since i.
text = input().strip()            # the string of letters
n = len(text)                     # n = how many letters

longest = 0
for i in range(n):                 # every start
    seen = set()                   # the letters of text[i..j]
    good = True                    # text[i..j] has no repeated letter so far
    for j in range(i, n):          # every end
        if text[j] in seen:
            good = False           # a repeat: this block and every longer one from i are bad
        seen.add(text[j])
        if good:
            longest = max(longest, j - i + 1)

print(longest)
