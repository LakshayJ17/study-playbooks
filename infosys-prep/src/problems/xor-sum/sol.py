import sys

BITS = 31   # numbers are at most 10^9 < 2^30


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    # cnt[b] = how many numbers have bit b switched on
    cnt = [0] * BITS
    for v in a:
        for b in range(BITS):
            if (v >> b) & 1:
                cnt[b] += 1

    def value(x):
        # XorSum(x) computed bit by bit
        total = 0
        for b in range(BITS):
            if (x >> b) & 1:
                total += (n - cnt[b]) << b   # x has the bit: numbers without it light up
            else:
                total += cnt[b] << b         # x lacks the bit: numbers with it light up
        return total

    # best pattern if there were no limit
    free = 0
    for b in range(BITS):
        if n - cnt[b] > cnt[b]:
            free |= 1 << b

    best = value(k)                          # candidate: x = K
    for b in range(BITS):
        if (k >> b) & 1:
            high = (k >> (b + 1)) << (b + 1)  # K's bits above b, bit b becomes 0
            low = free & ((1 << b) - 1)       # free choice below b
            best = max(best, value(high | low))

    print(best)


main()
