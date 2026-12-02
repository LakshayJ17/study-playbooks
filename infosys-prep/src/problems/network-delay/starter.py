# Network Delay Time
#
# Input:
#   line 1: n m source
#     (n computers 1..n, m cables, and the
#      signal starts at source at time 0)
#   next m lines: sender receiver delay
#     (a one-way cable sender -> receiver,
#      takes delay time)
# Output:
#   the time the last computer gets the
#   signal, or -1 if some computer never
#   gets it
#
# Limits: n <= 10^5, m <= 2 * 10^5,
#         1 <= delay <= 10^6
#
# Sample input:
#   5 7 1
#   1 2 4
#   1 3 1
#   3 2 2
#   2 4 1
#   3 4 5
#   4 5 3
#   3 5 9
# Sample output:
#   7


def solve(n, m, source, cables):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, m, source = map(int, input().split())
cables = []                  # each cable as (sender, receiver, delay)
for _ in range(m):
    sender, receiver, delay = map(int, input().split())
    cables.append((sender, receiver, delay))

print(solve(n, m, source, cables))
