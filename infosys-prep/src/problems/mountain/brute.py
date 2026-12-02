# Brute force: for each position, build the mountain that keeps it and count the mismatches
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

fewest = n                                    # changing every number always works
for kept in range(n):                         # try the mountain that keeps position 'kept' unchanged
    start = numbers[kept] - min(kept, n - 1 - kept)   # that mountain's start (its value at both ends)
    changes = 0
    for i in range(n):                        # compare every position with that mountain
        if numbers[i] != start + min(i, n - 1 - i):
            changes += 1
    fewest = min(fewest, changes)
print(fewest)
