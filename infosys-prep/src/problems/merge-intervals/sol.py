n = int(input())                              # n = how many bookings
bookings = []                                 # each booking is (start, end)
for _ in range(n):
    start, end = map(int, input().split())
    bookings.append((start, end))

bookings.sort()                               # by start time; each start keeps its own end

merged = []                                   # the busy blocks found so far, each as [start, end]
for start, end in bookings:
    # merged[-1] is the last block, and merged[-1][1] is its end
    if merged and start <= merged[-1][1]:
        # this booking starts before (or exactly when) the last block ends: it joins that block
        merged[-1][1] = max(merged[-1][1], end)   # max, because the booking may end inside the block
    else:
        merged.append([start, end])           # a gap before this booking: it starts a new block

for start, end in merged:
    print(start, end)
