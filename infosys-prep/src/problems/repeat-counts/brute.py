# Brute force: for each new value, scan the whole list to count its copies
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

repeated = 0       # different values that appear 2 or more times
once = 0           # values that appear exactly once
for i in range(n):
    value = numbers[i]
    seen_before = False
    for j in range(i):                # did this value already appear to the left?
        if numbers[j] == value:
            seen_before = True
            break
    if seen_before:
        continue                      # this value was counted at its first copy
    copies = 0
    for j in range(n):                # count every copy of the value
        if numbers[j] == value:
            copies += 1
    if copies > 1:
        repeated += 1
    else:
        once += 1

print(repeated, once)
