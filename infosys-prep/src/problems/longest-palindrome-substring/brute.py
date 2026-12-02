# Brute force: check every piece word[i..j] by reversing it, and keep the longest palindrome.
word = input().strip()            # the word (no spaces inside)
n = len(word)                     # n = how many letters

start, longest = 0, 1             # the best palindrome so far is word[start : start + longest]
for i in range(n):                # every piece word[i..j]
    for j in range(i, n):
        piece = word[i:j + 1]
        if piece == piece[::-1] and j - i + 1 > longest:   # a palindrome, and strictly longer
            longest = j - i + 1
            start = i             # a tie never replaces it, so the earliest start is kept

print(word[start:start + longest])
