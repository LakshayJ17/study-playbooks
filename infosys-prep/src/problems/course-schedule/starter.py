# Course Schedule
#
# Input:
#   line 1: n m   (n = how many courses,
#           numbered 0 .. n-1;
#           m = how many pairs)
#   next m lines: before after
#           (finish 'before' first)
# Output:
#   Yes, then the order on the next line
#   (in rounds: first every course that
#   needs nothing, then the next ready
#   ones, smaller numbers first in a
#   round), or No if it is impossible
#
# Limits: n <= 10^4, m <= 5 * 10^4,
#         a pair may repeat
#
# Sample input:
#   6 6
#   2 0
#   2 1
#   0 3
#   4 3
#   1 5
#   3 5
# Sample output:
#   Yes
#   2 4 0 1 3 5


def solve(n, m, pairs):
    # Write your logic here and return the answer.
    # pairs is a list of (before, after).
    # Return the order, or an empty list if the
    # courses cannot all be finished.
    # your code here

    return []


n, m = map(int, input().split())
pairs = []
for _ in range(m):
    before, after = map(int, input().split())
    pairs.append((before, after))

order = solve(n, m, pairs)
if len(order) == 0:
    print("No")
else:
    print("Yes")
    print(*order)
