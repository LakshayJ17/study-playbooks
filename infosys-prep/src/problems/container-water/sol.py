n = int(input())                          # n = how many poles
heights = list(map(int, input().split())) # heights[i] = how tall pole i is

left, right = 0, n - 1                    # one pointer at each end: the widest container first
best = 0
while left < right:
    width = right - left
    level = min(heights[left], heights[right])   # the water stops at the shorter pole
    water = level * width
    best = max(best, water)
    if heights[left] < heights[right]:
        left += 1                         # the left pole is shorter: it can never do better, drop it
    else:
        right -= 1                        # the right pole is shorter (or equal): drop it

print(best)
