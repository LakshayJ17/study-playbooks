n = int(input())                              # n = how many numbers (even)
numbers = list(map(int, input().split()))
largest = max(numbers)
budget = n // 2                               # we may pick at most this many numbers

# every XOR of these numbers is below limit = 2^bits (the next power of two above the largest number)
limit, bits = 1, 0
while limit <= largest:
    limit *= 2
    bits += 1

if budget >= bits:
    # Shortcut: any XOR that can be made at all needs at most `bits` numbers,
    # so the budget never stops us. Find every XOR we can reach and print the largest.
    reachable = {0}
    for number in numbers:
        if number not in reachable:           # it adds new values only if it is not reachable yet
            reachable |= {value ^ number for value in reachable}
    print(max(reachable))
else:
    impossible = n + 1                        # "cannot be made": more numbers than we have
    fewest = [impossible] * limit             # fewest[value] = fewest numbers whose XOR is value
    fewest[0] = 0                             # choosing nothing gives 0

    for number in numbers:
        # for every value: skip this number (keep fewest[value]),
        # or take it on top of value ^ number (fewest[value ^ number] + 1)
        taken = [fewest[value ^ number] + 1 for value in range(limit)]
        fewest = list(map(min, fewest, taken))   # the smaller of the two, value by value (fast in Python)

    answer = 0
    for value in range(limit - 1, 0, -1):     # largest value first; at least one number, so stop at 1
        if fewest[value] <= budget:
            answer = value
            break
    print(answer)
