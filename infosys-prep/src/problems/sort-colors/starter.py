# Sort 0s, 1s and 2s (Dutch National Flag)
#
# Input:
#   line 1: n   (n = how many numbers)
#   line 2: the n numbers, each 0, 1 or 2
# Output:
#   the numbers sorted (all 0s, then 1s,
#   then 2s) on one line
#
# Limits: 1 <= n <= 10^5
#   one pass, no library sort, no second list
#
# Sample input:
#   7
#   1 2 0 2 1 0 1
# Sample output:
#   0 0 1 1 1 2 2


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return the sorted numbers.
    # your code here

    return []


n = int(input())
numbers = list(map(int, input().split()))

result = solve(n, numbers)
print(' '.join(map(str, result)))
