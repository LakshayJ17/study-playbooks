n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

# the same starts as the main code: number i can stay only in the mountain that starts at numbers[i] - pattern
starts = sorted(numbers[i] - min(i, n - 1 - i) for i in range(n))   # equal starts now sit side by side

keep = 0      # the longest run of equal starts
run = 0       # the length of the run that ends at starts[i]
for i in range(n):
    if i > 0 and starts[i] == starts[i - 1]:
        run += 1          # the same start as the one before: the run grows
    else:
        run = 1           # a new start begins a new run
    keep = max(keep, run)

print(n - keep)
