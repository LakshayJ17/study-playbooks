n = int(input())                             # n = how many bars
heights = list(map(int, input().split()))

best = 0
stack = []                           # positions of bars; their heights grow from bottom to top
for i in range(n + 1):
    height = heights[i] if i < n else 0    # a pretend bar of height 0 after the end pops every bar left
    while stack and heights[stack[-1]] >= height:
        top = stack.pop()            # bar top is the shortest bar of the rectangle we measure now
        # bar i stops it on the right; the new top of the stack stops it on the left (-1 if none)
        left = stack[-1] if stack else -1
        width = i - left - 1         # the bars strictly between the two
        area = heights[top] * width
        if area > best:
            best = area
    stack.append(i)

print(best)
