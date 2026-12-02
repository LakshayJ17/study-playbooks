n, limit = map(int, input().split())      # n = how many numbers; a block's sum must stay <= limit
nums = list(map(int, input().split()))    # positive numbers

left = 0              # the window is nums[left..right], both ends included
window_sum = 0        # the sum of the numbers inside the window
best = 0              # the longest valid window found so far
for right in range(n):
    window_sum += nums[right]             # expand: nums[right] comes in on the right
    while window_sum > limit:             # too big: shrink from the left
        window_sum -= nums[left]          # nums[left] leaves the window
        left += 1
    best = max(best, right - left + 1)    # the window is valid now; count its numbers
print(best)
