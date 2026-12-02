# Make the Array a Mountain
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   the fewest changes that make a a
#   mountain: rising by exactly 1 from both
#   ends to the middle, like 3 4 5 4 3 or
#   2 3 3 2 (a change puts any value in
#   one place)
#
# Limits: n <= 10^5
#
# Sample input:
#   5
#   1 2 3 4 5
# Sample output:
#   2


def solve(n, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
a = list(map(int, input().split()))

print(solve(n, a))
