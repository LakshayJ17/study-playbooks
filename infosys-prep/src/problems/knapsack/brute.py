# Brute force: try all 2^n subsets of items and keep the best one that fits in the bag.
n, capacity = map(int, input().split())      # n = how many items
weights = list(map(int, input().split()))
values = list(map(int, input().split()))

answer = 0
for mask in range(1 << n):         # each mask is one subset: bit i = 1 means "take item i"
    total_weight = 0
    total_value = 0
    for i in range(n):
        if (mask >> i) & 1:        # is item i in this subset?
            total_weight += weights[i]
            total_value += values[i]
    if total_weight <= capacity:   # the subset fits in the bag
        answer = max(answer, total_value)

print(answer)
