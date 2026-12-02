# Brute force: try every pair of poles i < j and keep the most water
n = int(input())
heights = list(map(int, input().split()))

best = 0
for i in range(n):                        # i = position of the left pole
    for j in range(i + 1, n):             # j = position of a pole to its right
        width = j - i
        level = min(heights[i], heights[j])   # the water stops at the shorter pole
        best = max(best, level * width)

print(best)
