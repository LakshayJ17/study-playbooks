n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

total = sum(numbers)
if total % 2 == 1:
    print("No")                               # an odd total cannot be cut into two equal whole halves
else:
    half = total // 2

    # bit number 'amount' of bits is 1 when some of the numbers seen so far add up to exactly amount
    bits = 1                                  # only bit 0 is 1: pick no numbers, sum 0
    for number in numbers:
        # shifting left by 'number' adds number to every sum we can already make; OR (|) keeps the old sums too
        bits = bits | (bits << number)

    print("Yes" if (bits >> half) & 1 else "No")
