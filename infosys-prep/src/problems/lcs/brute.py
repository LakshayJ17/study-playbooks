# Brute force: try every subsequence of first (2^m of them) and keep the longest that is also inside second.
import sys


def is_subsequence(part, text):
    # walk through text once, ticking off the letters of part in order
    matched = 0                        # how many letters of part we have found so far
    for letter in text:
        if matched < len(part) and part[matched] == letter:
            matched += 1
    return matched == len(part)


# The two strings may be on one line or on two lines, so we read every word of the input at once.
data = sys.stdin.read().split()
first, second = data[0], data[1]
m = len(first)                         # m = how many letters in first

best = 0
for mask in range(1 << m):             # each mask picks a subsequence of first: bit i = 1 keeps first[i]
    part = ''
    for i in range(m):
        if (mask >> i) & 1:
            part += first[i]
    if len(part) > best and is_subsequence(part, second):
        best = len(part)

print(best)
