BITS = 31   # every number is at most 10^9, which fits in 30 bits

n, limit = map(int, input().split())          # n = how many numbers; x may be anything from 0 to limit
numbers = list(map(int, input().split()))

# ones[bit] = how many numbers have this bit switched on
ones = [0] * BITS
for number in numbers:
    for bit in range(BITS):
        if (number >> bit) & 1:
            ones[bit] += 1

# Walk the bits from the top.
# equal = best sum so far while x still copies limit on the bits done
# below = best sum so far once x is already smaller than limit (-1: no such x yet)
equal, below = 0, -1
for bit in range(BITS - 1, -1, -1):
    gain_zero = ones[bit] << bit              # x has 0 at this bit: the numbers with a 1 give 2^bit each
    gain_one = (n - ones[bit]) << bit         # x has 1 at this bit: the numbers with a 0 give 2^bit each
    new_below = -1
    if below >= 0:
        new_below = below + max(gain_zero, gain_one)     # already below limit: any bit is allowed
    if (limit >> bit) & 1:
        new_below = max(new_below, equal + gain_zero)    # limit has 1, x puts 0: x falls below limit
        equal += gain_one                                # x copies limit's 1
    else:
        equal += gain_zero                               # limit has 0: x must put 0 too
    below = new_below

best = max(equal, below)
print(best)
