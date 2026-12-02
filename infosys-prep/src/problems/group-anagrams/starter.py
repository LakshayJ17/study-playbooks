# Group the Anagrams
#
# Input:
#   line 1: n   (how many words)
#   then n words, lowercase, on one
#   line or one per line
# Output:
#   one group of anagrams per line,
#   words separated by spaces; groups
#   in the order their first word comes,
#   words in input order, repeats kept
#
# Limits: 1 <= n <= 10^5,
#         each word has 1 to 20 letters
#
# Sample input:
#   6
#   eat tea tan ate nat bat
# Sample output:
#   eat tea ate
#   tan nat
#   bat
import sys


def solve(n, words):
    # Write your logic here and return the answer.
    # Return the groups; each group is a list
    # of words.
    # your code here

    return []


# the words may be on one line or one per line,
# so read all the words at once
data = sys.stdin.read().split()
n = int(data[0])
words = data[1:1 + n]

groups = solve(n, words)
for group in groups:
    print(" ".join(group))
