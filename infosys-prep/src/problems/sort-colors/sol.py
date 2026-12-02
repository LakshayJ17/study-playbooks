n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))     # each number is 0, 1 or 2

# The four zones, kept true at every step:
#   positions 0 .. low-1 are 0s, low .. mid-1 are 1s,
#   mid .. high are not looked at yet, high+1 .. n-1 are 2s
low, mid, high = 0, 0, n - 1
while mid <= high:
    if numbers[mid] == 0:
        numbers[low], numbers[mid] = numbers[mid], numbers[low]   # send the 0 to the end of the 0 zone
        low += 1
        mid += 1
    elif numbers[mid] == 1:
        mid += 1                                                  # a 1 is already in the right zone
    else:
        numbers[mid], numbers[high] = numbers[high], numbers[mid] # send the 2 to the front of the 2 zone
        high -= 1                                                 # mid stays: the number that came from high is not checked yet

print(' '.join(map(str, numbers)))
