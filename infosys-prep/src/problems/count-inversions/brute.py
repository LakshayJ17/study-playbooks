# Brute force: check every pair of positions i < j
n = int(input())
numbers = list(map(int, input().split()))

inversions = 0
for i in range(n):                    # i = position of the left number
    for j in range(i + 1, n):         # j = every later position
        if numbers[i] > numbers[j]:
            inversions += 1           # a bigger number stands before a smaller one
print(inversions)
