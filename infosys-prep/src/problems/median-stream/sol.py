import heapq

n = int(input())                              # n = how many numbers arrive
numbers = list(map(int, input().split()))     # the numbers, in arrival order

# low = the smaller half. heapq always gives its SMALLEST item, so we store every number as -number:
# the smallest stored value then belongs to the biggest number, and -low[0] is the top of low.
low = []
high = []                                     # the bigger half: high[0] is its smallest number
medians = []
for number in numbers:
    if not low or number <= -low[0]:
        heapq.heappush(low, -number)          # number belongs to the smaller half
    else:
        heapq.heappush(high, number)          # number belongs to the bigger half
    # keep the sizes balanced: low may hold one more number than high, never fewer
    if len(low) > len(high) + 1:
        heapq.heappush(high, -heapq.heappop(low))     # move the biggest of low into high
    elif len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high))     # move the smallest of high into low

    if len(low) > len(high):
        median = float(-low[0])               # odd count: the middle number is the top of low
    else:
        median = (-low[0] + high[0]) / 2      # even count: the average of the two middle numbers
    medians.append(f"{median:.1f}")

print(' '.join(medians))
