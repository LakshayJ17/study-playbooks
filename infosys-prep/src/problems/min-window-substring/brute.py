# Brute force: from every start, grow the end until the piece covers target; keep the shortest
text = input().strip()
target = input().strip()

best_len = len(text) + 1                  # longer than any real window: means "nothing found yet"
best_start = 0
for left in range(len(text)):             # every start
    wanted = {}                           # fresh counts of target for this start
    for letter in target:
        wanted[letter] = wanted.get(letter, 0) + 1
    missing = len(target)                 # how many letters of target are not covered yet
    for right in range(left, len(text)):  # grow the end one letter at a time
        letter = text[right]
        if wanted.get(letter, 0) > 0:
            missing -= 1                  # the piece was short of this letter
        wanted[letter] = wanted.get(letter, 0) - 1
        if missing == 0:                  # text[left .. right] covers all of target
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            break                         # longer pieces from this start are never shorter

if best_len > len(text):
    print(-1)
else:
    print(text[best_start:best_start + best_len])
