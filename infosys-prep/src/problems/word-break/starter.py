# Word Break
#
# Input:
#   line 1: text   (a long word with no spaces)
#   line 2: n   (n = how many dictionary words)
#   line 3: the n dictionary words
# Output:
#   Yes if text can be cut so every piece
#   is a dictionary word (words may repeat),
#   otherwise No
#
# Limits: length of text <= 300, n <= 1000,
#         words of 1 to 20 letters
#
# Sample input:
#   sandwich
#   3
#   san sand wich
# Sample output:
#   Yes


def solve(text, n, words):
    # Write your logic here and return the answer.
    # your code here

    return False


text = input().strip()
n = int(input())
words = input().split()

if solve(text, n, words):
    print("Yes")
else:
    print("No")
