# Brute force: join any two bookings that overlap or touch, and repeat until no pair joins


def find_pair(bookings):
    # return the positions i, j of two bookings that overlap or touch, or None
    for i in range(len(bookings)):
        for j in range(i + 1, len(bookings)):
            first, second = bookings[i], bookings[j]
            if first[0] <= second[1] and second[0] <= first[1]:   # each starts before the other ends
                return i, j
    return None


n = int(input())                              # n = how many bookings
bookings = [list(map(int, input().split())) for _ in range(n)]   # each is [start, end]

while True:                                   # keep joining pairs until no pair joins
    pair = find_pair(bookings)
    if pair is None:
        break
    i, j = pair
    first, second = bookings[i], bookings[j]
    bookings[i] = [min(first[0], second[0]), max(first[1], second[1])]   # one bigger booking covers both
    bookings.pop(j)

bookings.sort()                               # print the blocks in order of start time
for start, end in bookings:
    print(start, end)
