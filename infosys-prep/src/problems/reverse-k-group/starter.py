# Reverse a Linked List in Groups of k
#
# Input:
#   line 1: n k   (n values, group size k)
#   line 2: n values a[0] .. a[n-1]
#   (put them in a linked list yourself)
# Output:
#   the list after reversing every full
#   group of k, values separated by spaces
#   (a last group shorter than k stays)
#
# Limits: 1 <= k <= n <= 10^5,
#         -10^9 <= value <= 10^9
#
# Sample input:
#   8 3
#   1 2 3 4 5 6 7 8
# Sample output:
#   3 2 1 6 5 4 7 8


def solve(n, k, a):
    # Write your logic here and return the answer.
    # Return the values in their final order.
    # your code here

    return []


n, k = map(int, input().split())
a = list(map(int, input().split()))

ans = solve(n, k, a)
print(' '.join(map(str, ans)))
