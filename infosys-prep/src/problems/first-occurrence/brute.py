# Brute force: walk from the left and stop at the first number equal to the target
n, target = map(int, input().split())
numbers = list(map(int, input().split()))

first = -1                       # stays -1 if the target never shows up
for i in range(n):               # i = position, walking from the left
    if numbers[i] == target:
        first = i                # the first match from the left is the first occurrence
        break

print(first)
