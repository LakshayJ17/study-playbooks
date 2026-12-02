# Minimum Window Substring
#
# Input:
#   line 1: text   (the long text)
#   line 2: target (the letters to cover)
#   (English letters; A and a are different)
# Output:
#   the shortest piece of text (neighbouring
#   letters) that holds every letter
#   of target, repeats included; on a tie the
#   first one; -1 if no piece works
#
# Limits: text and target have up to 10^5
#         letters each
#
# Sample input:
#   AXBYCAZB
#   ABC
# Sample output:
#   BYCA


def solve(text, target):
    # Write your logic here and return the answer.
    # Return the piece, or "-1" if none works.
    # your code here

    return ""


text = input().strip()
target = input().strip()

print(solve(text, target))
