# Move Zeroes to the End
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: the n numbers
# Output:
#   the numbers with every 0 moved to the end
#   (the others keep their order), on one
#   line, separated by spaces
#
# Limits: n <= 10^5, |number| <= 10^9
#
# Sample input:
#   7
#   0 1 0 3 12 0 5
# Sample output:
#   1 3 12 5 0 0 0


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the changed numbers as a list.
    # your code here

    return []


n = int(input())
numbers = list(map(int, input().split()))

moved = solve(n, numbers)
print(' '.join(map(str, moved)))
