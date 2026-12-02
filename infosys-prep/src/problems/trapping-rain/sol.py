n = int(input())                              # n = how many walls
heights = list(map(int, input().split()))     # the height of each wall, left to right

left, right = 0, n - 1         # one pointer at each end
left_max = right_max = 0       # the tallest wall seen so far from each side
water = 0                      # total water trapped so far
while left < right:
    if heights[left] < heights[right]:
        # the right side has a taller wall, so the left side decides the level at position left
        left_max = max(left_max, heights[left])
        water += left_max - heights[left]
        left += 1
    else:
        # the left side is at least as tall, so the right side decides the level at position right
        right_max = max(right_max, heights[right])
        water += right_max - heights[right]
        right -= 1

print(water)
