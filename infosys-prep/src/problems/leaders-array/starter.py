# Leaders in an Array
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: the n numbers
# Output:
#   the leaders, left to right, on one line,
#   separated by spaces (a leader is bigger
#   than every number to its right)
#
# Limits: 1 <= n <= 10^5, numbers can be
#         negative
#
# Sample input:
#   6
#   16 17 4 3 5 2
# Sample output:
#   17 5 2


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the leaders as a list, left to right.
    # your code here

    return []


n = int(input())
numbers = list(map(int, input().split()))

leaders = solve(n, numbers)
print(' '.join(map(str, leaders)))
