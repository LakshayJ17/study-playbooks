# Another way: sort the numbers so equal values sit side by side, then measure each run of equal values.
n = int(input())                              # n = how many numbers
numbers = sorted(map(int, input().split()))   # 1 2 2 3 3 3: each value now forms one run

repeated = 0       # different values that appear 2 or more times
once = 0           # values that appear exactly once
i = 0              # i = where the current run starts
while i < n:
    j = i
    while j < n and numbers[j] == numbers[i]:   # walk j to just after the end of this run
        j += 1
    if j - i > 1:                               # the run has j - i copies of numbers[i]
        repeated += 1
    else:
        once += 1
    i = j                                       # the next run starts where this one ended

print(repeated, once)
