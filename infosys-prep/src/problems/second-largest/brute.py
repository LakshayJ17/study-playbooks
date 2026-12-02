# Brute force: sort, then walk back from the end past every copy of the largest
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

numbers.sort()                         # smallest first, so the largest is at the end
largest = numbers[n - 1]
i = n - 1                              # i = the position we are looking at, walking back
while i >= 0 and numbers[i] == largest:
    i -= 1                             # a copy of the largest: step back
second = numbers[i] if i >= 0 else -1  # fell off the start: every number equals the largest

print(second)
