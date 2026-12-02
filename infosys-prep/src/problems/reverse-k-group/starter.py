# Reverse a Linked List in Groups of k
#
# Input:
#   line 1: n k   (n = how many values, k = the group size)
#   line 2: the n values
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


def solve(n, k, values):
    # Write your logic here and return the answer.
    # Return the values in their final order.
    # your code here

    return []


n, k = map(int, input().split())
values = list(map(int, input().split()))

result = solve(n, k, values)
print(' '.join(map(str, result)))
