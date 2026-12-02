n = int(input())                          # n = how many numbers
nums = list(map(int, input().split()))    # the numbers, each 0 or more

lines = []                                # the output lines, printed together at the end
total_xor = 0                             # the XOR of every number seen so far
for num in nums:
    binary = bin(num)[2:]                 # bin(5) is '0b101'; [2:] drops the '0b'

    # count the 1s: switch off the lowest 1 again and again until nothing is left
    ones = 0
    remaining = num                       # a copy, because the loop wipes it out
    while remaining > 0:
        remaining &= remaining - 1        # switches off the lowest 1 of remaining
        ones += 1

    power_of_two = num > 0 and (num & (num - 1)) == 0   # exactly one switch is on
    lines.append(f"{num} {binary} {ones} {'YES' if power_of_two else 'NO'}")
    total_xor ^= num                      # equal numbers cancel each other

lines.append(f"XOR {total_xor}")
print('\n'.join(lines))
