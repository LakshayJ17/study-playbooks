# Brute force: for each character, scan the whole word to count it; the first with count 1 wins
word = input().strip()

answer = -1
for i in range(len(word)):              # i = position of the character we test
    # count word[i] by scanning the whole word again
    times = 0
    for j in range(len(word)):
        if word[j] == word[i]:
            times += 1
    if times == 1:
        answer = word[i]                # the first character (in word order) that appears once
        break

print(answer)
