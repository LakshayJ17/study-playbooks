# Another way: high & (high - 1) switches off the lowest 1 bit of high.
# Keep doing it while high is still bigger than low.
low, high = map(int, input().split())

# while high > low, the range holds high - 1, so the lowest 1 bit of high cannot survive the AND
while high > low:
    high &= high - 1

print(high)
