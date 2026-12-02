# Brute force: try every block from position i to position j.
n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

best = numbers[0]            # the block must hold at least one number
for i in range(n):           # every start
    total = 0
    for j in range(i, n):    # every end, moving right
        total += numbers[j]  # total of the block from i to j
        best = max(best, total)

print(best)
