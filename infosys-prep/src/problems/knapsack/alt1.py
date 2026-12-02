n, capacity = map(int, input().split())      # n = how many items
weights = list(map(int, input().split()))
values = list(map(int, input().split()))

# best[i][room] = best value using only the first i items, with this much room
# row 0 (no items yet) stays all 0
best = [[0] * (capacity + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for room in range(capacity + 1):
        best[i][room] = best[i - 1][room]                  # leave item i (its weight is weights[i - 1])
        if weights[i - 1] <= room:
            # take it: the rest of the room comes from the row above
            take = best[i - 1][room - weights[i - 1]] + values[i - 1]
            if take > best[i][room]:
                best[i][room] = take

print(best[n][capacity])
