n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

# count[value] = how many times that value appears
count = {}
for number in numbers:
    count[number] = count.get(number, 0) + 1   # get(number, 0) gives 0 the first time we meet a value

repeated = 0       # different values that appear 2 or more times
once = 0           # values that appear exactly once
for times in count.values():                   # one entry per DIFFERENT value
    if times > 1:
        repeated += 1
    else:
        once += 1

print(repeated, once)
