# K-th Largest Element
#
# Input:
#   line 1: n k   (n numbers, which
#           place k to find)
#   line 2: n numbers a[0] .. a[n-1]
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


def solve(n, k, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, k = map(int, input().split())
a = list(map(int, input().split()))

print(solve(n, k, a))
