import random

n, k = map(int, input().split())             # n = how many numbers; we want the k-th biggest
numbers = list(map(int, input().split()))

target = n - k                   # in sorted order (smallest first) the answer would sit at position target
low, high = 0, n - 1             # the answer is somewhere in positions low..high
while True:
    pivot = numbers[random.randint(low, high)]
    # split positions low..high into three parts:
    #   < pivot: low .. equal_start-1,  == pivot: equal_start .. equal_end,  > pivot: equal_end+1 .. high
    equal_start, i, equal_end = low, low, high
    while i <= equal_end:
        if numbers[i] < pivot:
            numbers[equal_start], numbers[i] = numbers[i], numbers[equal_start]
            equal_start += 1
            i += 1
        elif numbers[i] > pivot:
            numbers[i], numbers[equal_end] = numbers[equal_end], numbers[i]
            equal_end -= 1
        else:
            i += 1
    if target < equal_start:     # the answer is among the smaller numbers
        high = equal_start - 1
    elif target > equal_end:     # the answer is among the bigger numbers
        low = equal_end + 1
    else:                        # position target holds a copy of the pivot
        print(pivot)
        break
