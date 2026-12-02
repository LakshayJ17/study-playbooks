# Merge Overlapping Intervals
#
# Input:
#   line 1: n   (how many bookings)
#   next n lines: s e   (start, end)
# Output:
#   the busy blocks after joining bookings
#   that overlap or touch, sorted by start,
#   one per line as: start end
#
# Limits: n <= 10^5, 0 <= s <= e <= 10^9
#
# Sample input:
#   7
#   8 10
#   1 3
#   2 6
#   15 18
#   10 12
#   4 5
#   17 20
# Sample output:
#   1 6
#   8 12
#   15 20


def solve(n, intervals):
    # Write your logic here and return the answer.
    # Return the blocks as a list of [start, end].
    # your code here

    return []


n = int(input())
intervals = []
for i in range(n):
    s, e = map(int, input().split())
    intervals.append([s, e])

merged = solve(n, intervals)
for s, e in merged:
    print(s, e)
