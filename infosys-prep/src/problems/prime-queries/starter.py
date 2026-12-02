# Primes in a Range
#
# Input:
#   line 1: query_count   (how many queries)
#   next lines: low high (one query per line)
# Output:
#   for each query, how many primes lie
#   from low to high (both included), one
#   answer per line, in query order
#
# Limits: up to 10^5 queries,
#         1 <= low <= high <= 10^6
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


def solve(query_count, queries):
    # Write your logic here and return the answer.
    # Return a list with one answer per query.
    # your code here

    return []


query_count = int(input())
queries = []
for i in range(query_count):
    low, high = map(int, input().split())
    queries.append((low, high))

answers = solve(query_count, queries)
for answer in answers:
    print(answer)
