n = int(input())
heights = list(map(int, input().split()))

# pole positions, from the tallest pole to the shortest
order = sorted(range(n), key=lambda i: heights[i], reverse=True)

leftmost = rightmost = order[0]           # the leftmost and rightmost of the poles seen so far
best = 0
for i in order[1:]:
    # every pole seen so far is at least as tall as pole i,
    # so with any of them the water stops at heights[i]; the farthest one gives the most
    width = max(i - leftmost, rightmost - i)
    best = max(best, heights[i] * width)
    leftmost = min(leftmost, i)
    rightmost = max(rightmost, i)

print(best)
