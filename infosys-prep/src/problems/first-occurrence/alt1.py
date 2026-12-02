n, target = map(int, input().split())
numbers = list(map(int, input().split()))

# find the first position whose value is >= target (the "lower bound");
# high = n stands for "after the last number"
low, high = 0, n
while low < high:
    mid = (low + high) // 2
    if numbers[mid] < target:
        low = mid + 1                # numbers[mid] is too small, so the boundary is to the right
    else:
        high = mid                   # numbers[mid] >= target: mid itself may be the first one

# low == high is the boundary; it is the answer only if the target really sits there
print(low if low < n and numbers[low] == target else -1)
