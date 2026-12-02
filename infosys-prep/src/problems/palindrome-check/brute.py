# Brute force: clean the line, then keep cutting off the first and last characters while they match
line = input()                                # the whole line, spaces and signs included

# keep only letters and digits, in lower case
cleaned = ''
for character in line:
    if character.isalnum():
        cleaned += character.lower()

# peel the ends: the first and last characters must match, then check what is left inside
answer = "YES"                                # 0 or 1 characters left at the end: nothing can break the mirror
while len(cleaned) >= 2:
    if cleaned[0] != cleaned[-1]:
        answer = "NO"
        break
    cleaned = cleaned[1:-1]                   # a new, shorter copy without the two ends

print(answer)
