# Word Break
#
# Input:
#   line 1: s   (a word with no spaces)
#   line 2: n   (dictionary size)
#   line 3: the n dictionary words
# Output:
#   Yes if s can be cut so that every piece
#   is a dictionary word (words may repeat),
#   otherwise No
#
# Limits: length of s <= 300, n <= 1000,
#         words of 1 to 20 letters
#
# Sample input:
#   sandwich
#   3
#   san sand wich
# Sample output:
#   Yes


def solve(s, n, words):
    # Write your logic here and return the answer.
    # your code here

    return False


s = input().strip()
n = int(input())
words = input().split()

if solve(s, n, words):
    print("Yes")
else:
    print("No")
