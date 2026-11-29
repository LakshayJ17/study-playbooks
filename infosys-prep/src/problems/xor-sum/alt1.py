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

    # tight = best sum so far while x still equals k on the bits done, loose = x is already below k (-1: no such x yet)
    tight, loose = 0, -1
    for b in range(BITS - 1, -1, -1):
        gain0 = cnt[b] << b              # x has 0 at bit b: the numbers with a 1 light up
        gain1 = (n - cnt[b]) << b        # x has 1 at bit b: the numbers with a 0 light up
        new_loose = -1
        if loose >= 0:
            new_loose = loose + max(gain0, gain1)          # already below k: any bit is allowed
        if (k >> b) & 1:
            new_loose = max(new_loose, tight + gain0)      # k has 1, x puts 0: x falls below k
            tight += gain1                                 # x copies k's 1
        else:
            tight += gain0                                 # k has 0: x must put 0 too
        loose = new_loose

    best = max(tight, loose)
    print(best)


main()
