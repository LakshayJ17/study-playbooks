# 0/1 Knapsack
#
# Input:
#   line 1: n W   (n items, the bag
#           holds at most W kg)
#   line 2: n weights wt[0] .. wt[n-1]
#   line 3: n values val[0] .. val[n-1]
# Output:
#   the largest total value that fits,
#   taking each item once or not at all
#
# Limits: plan for n * W up to 10^7,
#         values up to 10^9
#
# Sample input:
#   3 4
#   4 5 1
#   1 2 3
# Sample output:
#   3


def solve(n, W, wt, val):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, W = map(int, input().split())
wt = list(map(int, input().split()))
val = list(map(int, input().split()))

print(solve(n, W, wt, val))
