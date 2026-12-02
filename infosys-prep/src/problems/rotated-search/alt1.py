# Another way: first find where the drop is (the smallest number) with one binary search,
# then do a plain binary search in the run that can hold the target.
n, target = map(int, input().split())        # n = how many numbers
numbers = list(map(int, input().split()))

# search 1: start = position of the smallest number (the first number after the drop)
low, high = 0, n - 1
while low < high:
    mid = (low + high) // 2
    if numbers[mid] > numbers[high]:
        low = mid + 1          # the numbers go down somewhere after mid, so the drop is to the right
    else:
        high = mid             # mid..high is sorted, so the smallest is at mid or to its left
start = low

# the two sorted runs are start..n-1 and 0..start-1; pick the one that can hold the target
if numbers[start] <= target <= numbers[n - 1]:
    low, high = start, n - 1
else:
    low, high = 0, start - 1

# search 2: plain binary search in that run
answer = -1
while low <= high:
    mid = (low + high) // 2
    if numbers[mid] == target:
        answer = mid
        break
    if numbers[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

print(answer)
