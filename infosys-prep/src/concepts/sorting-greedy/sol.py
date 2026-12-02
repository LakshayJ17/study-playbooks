n = int(input())                          # n = how many meetings
meetings = []                             # each meeting is a pair (start, end)
for _ in range(n):
    start, end = map(int, input().split())
    meetings.append((start, end))

# the meeting that ends first frees the room soonest, so sort by end time (ties: by start time)
meetings.sort(key=lambda meeting: (meeting[1], meeting[0]))

count = 0                                 # how many meetings we have taken
last_end = float('-inf')                  # end time of the last meeting taken; nothing yet, so any meeting fits
for start, end in meetings:
    if start >= last_end:                 # it starts after (or exactly when) the last one ends
        count += 1
        last_end = end
print(count)
