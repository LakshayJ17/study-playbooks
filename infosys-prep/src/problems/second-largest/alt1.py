# Another way: two passes. Pass 1 finds the largest; pass 2 finds the largest value below it.
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

# pass 1: find the largest value
largest = -1
for number in numbers:
    if number > largest:
        largest = number

# pass 2: the largest value that is strictly smaller than largest
second = -1
for number in numbers:
    if number < largest and number > second:
        second = number

print(second)
