# Network Delay Time
#
# Input:
#   line 1: n m src
#     (n computers 1..n, m cables, and the
#      signal starts at src at time 0)
#   next m lines: u v w
#     (a one-way cable u -> v, takes w time)
# Output:
#   the time the last computer gets the
#   signal, or -1 if some computer never
#   gets it
#
# Limits: n <= 10^5, m <= 2 * 10^5,
#         1 <= w <= 10^6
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


def solve(n, m, src, edges):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, m, src = map(int, input().split())
edges = []
for i in range(m):
    u, v, w = map(int, input().split())
    edges.append((u, v, w))

print(solve(n, m, src, edges))
