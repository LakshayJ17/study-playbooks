n, target = map(int, input().split())        # n = how many numbers, target = the value to find
numbers = list(map(int, input().split()))    # sorted from small to big

low, high = 0, n - 1                         # the first target can only be at positions low .. high
first = -1                                   # the earliest position of target found so far (-1 = none yet)
while low <= high:
    mid = (low + high) // 2                  # the middle position of the search area
    if numbers[mid] == target:
        first = mid                          # found one, but an earlier one may exist
        high = mid - 1                       # so keep searching the left half
    elif numbers[mid] < target:
        low = mid + 1                        # too small: the target is to the right
    else:
        high = mid - 1                       # too big: the target is to the left

print(first)
