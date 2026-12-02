# Sliding Window Maximum
#
# Input:
#   line 1: n k   (n numbers, window size k)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   the biggest number in each window of k
#   neighbours, from left to right:
#   n - k + 1 numbers on one line
#
# Limits: 1 <= k <= n <= 10^5,
#         -10^9 <= a[i] <= 10^9
#
# Sample input:
#   8 3
#   4 2 12 3 8 7 1 9
# Sample output:
#   12 12 12 8 8 9


def solve(n, k, a):
    # Write your logic here and return the answer.
    # Return the n - k + 1 window maximums.
    # your code here

    return []


n, k = map(int, input().split())
a = list(map(int, input().split()))

ans = solve(n, k, a)
print(' '.join(map(str, ans)))
