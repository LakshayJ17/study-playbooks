# 0/1 Knapsack
#
# Input:
#   line 1: n capacity   (n items, the
#           bag holds at most capacity kg)
#   line 2: the n weights
#   line 3: the n values
# Output:
#   the largest total value that fits,
#   taking each item once or not at all
#
# Limits: plan for n * capacity up to 10^7,
#         values up to 10^9
#
# Sample input:
#   3 4
#   4 5 1
#   1 2 3
# Sample output:
#   3


def solve(n, capacity, weights, values):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, capacity = map(int, input().split())
weights = list(map(int, input().split()))
values = list(map(int, input().split()))

print(solve(n, capacity, weights, values))
