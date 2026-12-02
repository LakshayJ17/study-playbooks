n, capacity = map(int, input().split())      # n = how many items; the bag holds at most capacity kg
weights = list(map(int, input().split()))
values = list(map(int, input().split()))

# best[room] = best total value that fits in a bag with this much room, using the items seen so far
best = [0] * (capacity + 1)
for i in range(n):
    # go DOWN so best[room - weights[i]] still means "without item i" (each item once)
    for room in range(capacity, weights[i] - 1, -1):
        take = best[room - weights[i]] + values[i]    # value if we put item i in
        if take > best[room]:
            best[room] = take

print(best[capacity])
