# Make the Array a Mountain
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: the n numbers
# Output:
#   the fewest changes that make the row a
#   mountain: rising by exactly 1 from both
#   ends to the middle, like 3 4 5 4 3 or
#   2 3 3 2 (a change puts any value at
#   one position)
#
# Limits: n <= 10^5
#
# Sample input:
#   5
#   1 2 3 4 5
# Sample output:
#   2


def solve(n, numbers):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
numbers = list(map(int, input().split()))

print(solve(n, numbers))
