# Pairs with a Target Sum
#
# Input:
#   line 1: n k   (n cards, target k)
#   line 2: n numbers a[0] .. a[n-1]
# Output:
#   how many pairs i < j have
#   a[i] + a[j] = k
#
# Limits: n <= 10^5, a[i] <= 10^9,
#         k <= 2 * 10^9
#
# Sample input:
#   6 10
#   4 6 5 5 6 3
# Sample output:
#   3


def solve(n, k, a):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, k = map(int, input().split())
a = list(map(int, input().split()))

print(solve(n, k, a))
