# K-th Largest Element
#
# Input:
#   line 1: n k   (n numbers; find the
#           k-th biggest)
#   line 2: the n numbers
# Output:
#   the k-th biggest number (from
#   biggest to smallest, counting from
#   1; repeats count separately)
#
# Limits: 1 <= k <= n <= 10^5
#
# Sample input:
#   6 2
#   3 2 1 5 6 4
# Sample output:
#   5


def solve(n, k, numbers):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, k = map(int, input().split())
numbers = list(map(int, input().split()))

print(solve(n, k, numbers))
