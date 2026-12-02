word = input().strip()            # the word (no spaces inside)
n = len(word)                     # n = how many letters

palindrome = [[False] * n for _ in range(n)]   # palindrome[i][j] is True when word[i..j] reads the same both ways
for i in range(n):
    palindrome[i][i] = True                    # one letter is always a palindrome
start, longest = 0, 1
for length in range(2, n + 1):            # short pieces first, so palindrome[i+1][j-1] is ready when needed
    for i in range(n - length + 1):       # i from left to right, so a tie keeps the earlier start
        j = i + length - 1
        # word[i..j] is a palindrome when its two ends match and the inside word[i+1..j-1] is one
        if word[i] == word[j] and (length == 2 or palindrome[i + 1][j - 1]):
            palindrome[i][j] = True
            if length > longest:
                longest = length
                start = i

print(word[start:start + longest])
