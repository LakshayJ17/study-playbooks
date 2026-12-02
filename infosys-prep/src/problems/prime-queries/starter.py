# Primes in a Range
#
# Input:
#   line 1: q   (how many queries)
#   next q lines: l r
# Output:
#   for each query, how many primes lie
#   from l to r (both included), one
#   answer per line, in query order
#
# Limits: q <= 10^5, 1 <= l <= r <= 10^6
#
# Sample input:
#   4
#   1 10
#   6 20
#   14 16
#   13 13
# Sample output:
#   4
#   5
#   0
#   1


def solve(q, queries):
    # Write your logic here and return the answer.
    # Return a list with one answer per query.
    # your code here

    return []


q = int(input())
queries = []
for i in range(q):
    l, r = map(int, input().split())
    queries.append((l, r))

ans = solve(q, queries)
for x in ans:
    print(x)
