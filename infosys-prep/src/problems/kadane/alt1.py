n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

prefix = 0     # total of all numbers up to and including the current one
lowest = 0     # smallest prefix total seen BEFORE the current number (0 = nothing taken yet)
best = numbers[0]
for number in numbers:
    prefix += number
    # block ending here = prefix minus some earlier prefix; subtract the smallest one
    best = max(best, prefix - lowest)
    lowest = min(lowest, prefix)   # only now may this prefix be used, so the block is never empty

print(best)
