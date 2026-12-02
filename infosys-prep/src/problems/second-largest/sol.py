n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

largest = -1       # the largest value so far (-1 = none yet; every number is at least 1)
second = -1        # the largest value that is SMALLER than largest (-1 = none yet)
for number in numbers:
    if number > largest:
        second = largest       # the old largest becomes the runner-up
        largest = number
    elif number < largest and number > second:
        second = number        # not a new largest, but a better runner-up
    # number == largest: another copy of the largest, it changes nothing

print(second)
