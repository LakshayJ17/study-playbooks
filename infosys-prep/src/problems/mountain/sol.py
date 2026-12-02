n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

# Every mountain is a start number plus a fixed pattern: 0 1 2 ... up to the middle, then back down to 0.
count = {}                                    # count[start] = how many numbers fit the mountain with this start
for i in range(n):
    pattern = min(i, n - 1 - i)               # the pattern at position i: counts up to the middle, then down
    start = numbers[i] - pattern              # the only mountain this number fits starts here
    count[start] = count.get(start, 0) + 1

keep = max(count.values())                    # the most numbers that fit one mountain: they can stay
print(n - keep)                               # every other number must change
