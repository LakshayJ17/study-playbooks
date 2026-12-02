# Brute force: try every block start..end of side-by-side bars.
n = int(input())                             # n = how many bars
heights = list(map(int, input().split()))

best = 0
for start in range(n):                       # first bar of the block
    shortest = heights[start]                # shortest bar in start..end so far
    for end in range(start, n):              # last bar of the block, moving right
        shortest = min(shortest, heights[end])
        area = shortest * (end - start + 1)  # the block is 'shortest' tall and end - start + 1 wide
        best = max(best, area)

print(best)
