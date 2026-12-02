n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

ending_here = numbers[0]   # best total of a block that ends at the current number
best = numbers[0]          # best total seen anywhere so far
for number in numbers[1:]:     # numbers[0] is already used, so start at the second number
    # either extend the previous block or start a new block at this number
    ending_here = max(number, ending_here + number)
    best = max(best, ending_here)

print(best)
