def largest(heights):
    # The biggest rectangle under a bar chart (the same method as the Histogram problem).
    n = len(heights)                          # n = how many bars
    left = [-1] * n                           # left[i] = position of the nearest SHORTER bar to the left of bar i (-1 if none)
    stack = []                                # positions of bars; their heights grow from bottom to top
    for i in range(n):
        while stack and heights[stack[-1]] >= heights[i]:
            stack.pop()                       # as tall as bar i or taller: it can never block bar i or any later bar
        if stack:
            left[i] = stack[-1]
        stack.append(i)
    right = [n] * n                           # right[i] = position of the nearest SHORTER bar to the right (n if none)
    stack = []
    for i in range(n - 1, -1, -1):            # the same walk, from the right end
        while stack and heights[stack[-1]] >= heights[i]:
            stack.pop()
        if stack:
            right[i] = stack[-1]
        stack.append(i)
    best = 0
    for i in range(n):
        width = right[i] - left[i] - 1        # the bars strictly between the two shorter bars
        best = max(best, heights[i] * width)  # a rectangle as tall as bar i, as wide as it can stretch
    return best


rows, cols = map(int, input().split())
heights = [0] * cols                          # heights[col] = how many 1s stand one above another in this column, ending at the current row
best = 0
for row in range(rows):
    cells = list(map(int, input().split()))   # the 0s and 1s of this row
    for col in range(cols):
        if cells[col] == 1:
            heights[col] += 1                 # the column of 1s grows by one
        else:
            heights[col] = 0                  # a 0 breaks the column, so its bar drops to 0
    best = max(best, largest(heights))        # the best rectangle whose bottom edge is this row
print(best)
