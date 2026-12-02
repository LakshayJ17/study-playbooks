line = input()                                # the whole line, spaces and signs included

# keep only letters and digits, in lower case
kept = []
for character in line:
    if character.isalnum():
        kept.append(character.lower())

forward = ''.join(kept)
backward = forward[::-1]                      # the same characters, last one first
print("YES" if forward == backward else "NO")
