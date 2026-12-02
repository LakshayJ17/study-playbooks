# Minimum Speed to Finish in Time
#
# Input:
#   line 1: n hours   (n = how many chapters,
#                    hours = the hours she has)
#   line 2: the pages in each of the n chapters
# Output:
#   the smallest speed (pages per hour)
#   that finishes every chapter within
#   the given hours (each hour she reads
#   from one chapter only)
#
# Limits: n <= 10^5, hours <= 10^9 (and hours >= n),
#         each chapter <= 10^9 pages
#
# Sample input:
#   4 8
#   11 6 15 4
# Sample output:
#   6


def solve(n, hours, pages):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, hours = map(int, input().split())
pages = list(map(int, input().split()))

print(solve(n, hours, pages))
