# Minimum Speed to Finish in Time
#
# Input:
#   line 1: n H   (n chapters, H hours)
#   line 2: n numbers pages[0] .. pages[n-1]
# Output:
#   the smallest speed k (pages per hour)
#   that finishes every chapter within H
#   hours (each hour she reads from one
#   chapter only)
#
# Limits: n <= 10^5, H <= 10^9 (and H >= n),
#         pages[i] <= 10^9
#
# Sample input:
#   4 8
#   11 6 15 4
# Sample output:
#   6


def solve(n, H, pages):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, H = map(int, input().split())
pages = list(map(int, input().split()))

print(solve(n, H, pages))
