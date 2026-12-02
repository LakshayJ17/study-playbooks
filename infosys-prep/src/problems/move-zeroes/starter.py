# Move Zeroes to the End
#
# Input:
#   line 1: n   (how many numbers)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   the array with every 0 moved to the end
#   (the others keep their order), on one
#   line, separated by spaces
#
# Limits: n <= 10^5, |a[i]| <= 10^9
#
# Sample input:
#   7
#   0 1 0 3 12 0 5
# Sample output:
#   1 3 12 5 0 0 0


def solve(n, a):
    # Write your logic here and return the answer.
    # Return the changed array as a list.
    # your code here

    return []


n = int(input())
a = list(map(int, input().split()))

ans = solve(n, a)
print(' '.join(map(str, ans)))
