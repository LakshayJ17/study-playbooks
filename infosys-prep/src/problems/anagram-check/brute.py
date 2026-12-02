# Brute force: for each letter of the first word, find and cross out an unused copy of it in the second word
first = input().strip()
second = input().strip()

answer = "YES"
if len(first) != len(second):
    answer = "NO"                        # different lengths can never use the same letters
else:
    used = [False] * len(second)         # used[j] becomes True once second[j] is crossed out
    for letter in first:
        found = False
        for j in range(len(second)):     # walk the second word to find an unused copy of letter
            if not used[j] and second[j] == letter:
                used[j] = True           # cross it out so it is not used twice
                found = True
                break
        if not found:
            answer = "NO"                # this letter has no partner left in the second word
            break

print(answer)
