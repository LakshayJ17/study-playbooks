n = int(input())                              # n = how many bookings
starts, ends = [], []
for _ in range(n):
    start, end = map(int, input().split())
    starts.append(start)
    ends.append(end)
starts.sort()                                 # all start times, sorted on their own
ends.sort()                                   # all end times, sorted on their own

block_start = starts[0]                       # where the current busy block begins
for i in range(n):
    # just after ends[i], i + 1 bookings have ended; the hall is empty if the next start comes later
    if i == n - 1 or starts[i + 1] > ends[i]:
        print(block_start, ends[i])           # close the block at ends[i]
        if i < n - 1:
            block_start = starts[i + 1]       # the next block begins here
