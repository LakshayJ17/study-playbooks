# Merge Overlapping Intervals
#
# Input:
#   line 1: n   (how many bookings)
#   next n lines: start end
# Output:
#   the busy blocks after joining bookings
#   that overlap or touch, sorted by start,
#   one per line as: start end
#
# Limits: n <= 10^5, 0 <= start <= end <= 10^9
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


def solve(n, bookings):
    # Write your logic here and return the answer.
    # Return the blocks as a list of [start, end].
    # your code here

    return []


n = int(input())
bookings = []
for _ in range(n):
    start, end = map(int, input().split())
    bookings.append([start, end])

merged = solve(n, bookings)
for start, end in merged:
    print(start, end)
