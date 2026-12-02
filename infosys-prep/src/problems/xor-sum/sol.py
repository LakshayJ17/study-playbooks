BITS = 31   # every number is at most 10^9, which fits in 30 bits (2^30 is about 1.07 * 10^9)

n, limit = map(int, input().split())          # n = how many numbers; x may be anything from 0 to limit
numbers = list(map(int, input().split()))

# ones[bit] = how many numbers have this bit switched on
ones = [0] * BITS
for number in numbers:
    for bit in range(BITS):
        if (number >> bit) & 1:
            ones[bit] += 1


def xor_sum(x):
    # (x ^ numbers[0]) + (x ^ numbers[1]) + ..., worked out one bit column at a time
    total = 0
    for bit in range(BITS):
        if (x >> bit) & 1:
            total += (n - ones[bit]) << bit   # x has a 1 here: the numbers with a 0 here give 2^bit each
        else:
            total += ones[bit] << bit         # x has a 0 here: the numbers with a 1 here give 2^bit each
    return total


# ideal = the best x if there were no limit: in each column, take the side that gives more
ideal = 0
for bit in range(BITS):
    if n - ones[bit] > ones[bit]:
        ideal |= 1 << bit

best = xor_sum(limit)                         # candidate: x = limit itself
for bit in range(BITS):
    if (limit >> bit) & 1:
        high = (limit >> (bit + 1)) << (bit + 1)   # limit's bits above `bit`; this bit becomes 0
        low = ideal & ((1 << bit) - 1)             # below `bit`, any choice is allowed: take ideal's bits
        best = max(best, xor_sum(high | low))

print(best)
