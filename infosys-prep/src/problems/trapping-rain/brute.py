# Brute force: for every position, scan left and right for the tallest walls
n = int(input())                              # n = how many walls
heights = list(map(int, input().split()))     # the height of each wall, left to right

water = 0
for i in range(n):
    left_max = 0
    for j in range(0, i + 1):          # tallest wall from position 0 to i
        left_max = max(left_max, heights[j])
    right_max = 0
    for j in range(i, n):              # tallest wall from position i to n - 1
        right_max = max(right_max, heights[j])
    water += min(left_max, right_max) - heights[i]   # the lower side sets the level

print(water)
