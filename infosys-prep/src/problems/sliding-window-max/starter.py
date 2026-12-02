# Sliding Window Maximum
#
# Input:
#   line 1: n width   (n = how many numbers,
#                  width = the window size)
#   line 2: the n numbers
# Output:
#   the biggest number in each window of width
#   neighbours, from left to right:
#   n - width + 1 numbers on one line
#
# Limits: 1 <= width <= n <= 10^5,
#         each number -10^9 to 10^9
#
# Sample input:
#   8 3
#   4 2 12 3 8 7 1 9
# Sample output:
#   12 12 12 8 8 9


def solve(n, width, numbers):
    # Write your logic here and return the answer.
    # Return the n - width + 1 window maximums.
    # your code here

    return []


n, width = map(int, input().split())
numbers = list(map(int, input().split()))

answers = solve(n, width, numbers)
print(' '.join(map(str, answers)))
