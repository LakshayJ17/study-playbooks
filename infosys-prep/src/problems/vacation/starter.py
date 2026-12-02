# Longest Vacation
#
# Input:
#   line 1: n m cancels
#     n = days (numbered 1 to n)
#     m = how many busy days
#     cancels = busy days you may cancel (at most)
#   line 2: the m busy days
#           (any order, may repeat)
# Output:
#   the longest run of free days in a row
#
# Limits: n <= 10^6
#
# Sample input:
#   10 5 2
#   6 9 3 2 7
# Sample output:
#   5


def solve(n, m, cancels, days):
    # Write your logic here and return the answer.
    # your code here

    return 0


n, m, cancels = map(int, input().split())
days = list(map(int, input().split()))

print(solve(n, m, cancels, days))
