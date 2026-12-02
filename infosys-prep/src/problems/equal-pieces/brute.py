# Brute force: try every number of pieces from the length down to 1; it works when it divides every letter count
text = input().strip()

# count[letter] = how many times this letter appears
count = {}
for letter in text:
    count[letter] = count.get(letter, 0) + 1

answer = 1
for pieces in range(len(text), 0, -1):       # from the most possible down to 1
    works = True
    for times in count.values():
        if times % pieces != 0:
            works = False                     # this letter cannot be shared equally among the pieces
            break
    if works:
        answer = pieces                       # the first number that works is the largest
        break

print(answer)
