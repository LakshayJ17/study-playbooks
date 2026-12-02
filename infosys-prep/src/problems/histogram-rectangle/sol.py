n = int(input())                             # n = how many bars
heights = list(map(int, input().split()))    # heights[i] = how tall bar i is

# left[i] = position of the nearest SHORTER bar on the left of bar i (-1 if none)
left = [-1] * n
stack = []                       # positions of bars; their heights grow from bottom to top
for i in range(n):
    # a bar that is not shorter than heights[i] can never stop bar i, or any bar after it
    while stack and heights[stack[-1]] >= heights[i]:
        stack.pop()
    if stack:
        left[i] = stack[-1]      # the top is now the nearest shorter bar
    stack.append(i)

# right[i] = position of the nearest SHORTER bar on the right of bar i (n if none)
right = [n] * n
stack = []
for i in range(n - 1, -1, -1):   # the same walk, starting from the right end
    while stack and heights[stack[-1]] >= heights[i]:
        stack.pop()
    if stack:
        right[i] = stack[-1]
    stack.append(i)

best = 0
for i in range(n):
    width = right[i] - left[i] - 1    # the bars strictly between the two shorter bars
    area = heights[i] * width         # bar i is the shortest bar of this rectangle
    if area > best:
        best = area
print(best)
