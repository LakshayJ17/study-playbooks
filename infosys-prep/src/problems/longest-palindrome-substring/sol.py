word = input().strip()            # the word (no spaces inside)
n = len(word)                     # n = how many letters

start, longest = 0, 1             # the best palindrome so far is word[start : start + longest]
for centre in range(n):
    # gap = 0: the middle is the letter word[centre] (odd length, like aba)
    # gap = 1: the middle is between word[centre] and word[centre + 1] (even length, like abba)
    for gap in range(2):
        left, right = centre, centre + gap
        while left >= 0 and right < n and word[left] == word[right]:   # both ends match: grow one step each side
            left -= 1
            right += 1
        # the loop stopped one step too far on each side, so the palindrome is word[left+1 .. right-1]
        if right - left - 1 > longest:     # strictly longer only, so a tie keeps the earlier start
            longest = right - left - 1
            start = left + 1

print(word[start:start + longest])
