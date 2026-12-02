n = int(input())                              # n = how many walls
heights = list(map(int, input().split()))     # the height of each wall, left to right

stack = []    # positions of walls still waiting for a taller wall on their right (heights go down)
water = 0
for i in range(n):
    # wall i is taller than the wall on top of the stack: it closes a dip, fill it one layer at a time
    while stack and heights[i] > heights[stack[-1]]:
        bottom = stack.pop()                                   # the floor of this layer
        if not stack:
            break                                              # no wall on the left: the water spills out
        left = stack[-1]                                       # the wall on the left of the dip
        width = i - left - 1                                   # positions between the two walls
        level = min(heights[left], heights[i]) - heights[bottom]   # how tall this layer of water is
        water += width * level
    stack.append(i)

print(water)
