# Repeated vs Non-Repeated Counts
#
# Input:
#   line 1: n   (n = how many numbers)
#   line 2: the n numbers
# Output:
#   two counts on one line:
#   how many different values appear 2+ times,
#   how many values appear exactly once
#
# Limits: n <= 10^5,
#         each number -10^9 to 10^9
#
# Sample input:
#   6
#   1 2 2 3 3 3
# Sample output:
#   2 1


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the two counts: repeated, once
    # your code here

    return 0, 0


n = int(input())
numbers = list(map(int, input().split()))

repeated, once = solve(n, numbers)
print(repeated, once)
