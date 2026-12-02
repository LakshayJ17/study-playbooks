n, target = map(int, input().split())        # n = how many numbers
numbers = list(map(int, input().split()))     # a sorted list that was cut and turned

low, high = 0, n - 1           # the target can only be at a position from low to high
answer = -1                    # stays -1 if the target is not in the list
while low <= high:
    mid = (low + high) // 2
    if numbers[mid] == target:
        answer = mid
        break
    if numbers[low] <= numbers[mid]:
        # the left half (low..mid) has no drop, so it is sorted
        if numbers[low] <= target < numbers[mid]:
            high = mid - 1     # the target sits inside the sorted left half
        else:
            low = mid + 1      # the target cannot be there, so search the right half
    else:
        # the drop is in the left half, so the right half (mid..high) is sorted
        if numbers[mid] < target <= numbers[high]:
            low = mid + 1      # the target sits inside the sorted right half
        else:
            high = mid - 1     # the target cannot be there, so search the left half

print(answer)
