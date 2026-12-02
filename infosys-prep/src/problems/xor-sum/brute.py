# Brute force: try every x from 0 to limit and add up x ^ number for every number
n, limit = map(int, input().split())          # n = how many numbers; x may be anything from 0 to limit
numbers = list(map(int, input().split()))

best = 0
for x in range(limit + 1):        # every allowed x
    total = 0
    for number in numbers:
        total += x ^ number       # XorSum(x), one number at a time
    best = max(best, total)

print(best)
