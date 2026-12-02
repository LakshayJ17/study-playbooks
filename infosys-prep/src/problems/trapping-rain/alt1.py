n = int(input())                              # n = how many walls
heights = list(map(int, input().split()))     # the height of each wall, left to right

left_max = [0] * n     # left_max[i] = tallest wall from position 0 to i
right_max = [0] * n    # right_max[i] = tallest wall from position i to n - 1
left_max[0] = heights[0]
for i in range(1, n):                  # fill left to right
    left_max[i] = max(left_max[i - 1], heights[i])
right_max[n - 1] = heights[n - 1]
for i in range(n - 2, -1, -1):         # fill right to left
    right_max[i] = max(right_max[i + 1], heights[i])

water = 0
for i in range(n):
    # the lower of the two tallest walls sets the water level above position i
    water += min(left_max[i], right_max[i]) - heights[i]

print(water)
