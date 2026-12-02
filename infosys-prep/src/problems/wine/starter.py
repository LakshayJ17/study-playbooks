# Wine Bottle Transport
#
# Input:
#   line 1: n   (houses in a line)
#   line 2: n numbers a[0] .. a[n-1]
#     a[i] > 0: house i buys a[i] bottles
#     a[i] < 0: house i sells -a[i] bottles
#     (the numbers add up to 0)
# Output:
#   the least total work, where carrying one
#   bottle to the next-door house costs 1
#
# Limits: n <= 10^5, |a[i]| <= 1000
#
# Sample input:
#   5
#   5 -4 1 -3 1
# Sample output:
#   9


def solve(n, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n = int(input())
a = list(map(int, input().split()))

print(solve(n, a))
