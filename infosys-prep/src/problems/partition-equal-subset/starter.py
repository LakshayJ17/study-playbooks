# Partition Equal Subset Sum
#
# Input:
#   line 1: n   (n = how many numbers)
#   line 2: the n numbers
# Output:
#   Yes if the numbers can be split into
#   two groups with the same sum (each
#   number in exactly one group),
#   otherwise No
#
# Limits: 1 <= n <= 200, each number 1 to 100
#
# Sample input:
#   5
#   3 1 4 2 2
# Sample output:
#   Yes


def solve(n, numbers):
    # Write your logic here and return the answer.
    # Return True for Yes, False for No.
    # your code here

    return False


n = int(input())
numbers = list(map(int, input().split()))

print("Yes" if solve(n, numbers) else "No")
