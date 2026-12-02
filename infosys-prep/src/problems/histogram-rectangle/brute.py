import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    best = 0
    for L in range(n):                 # first bar of the block
        low = h[L]                     # shortest bar in L..R so far
        for R in range(L, n):          # last bar of the block, moving right
            low = min(low, h[R])
            area = low * (R - L + 1)   # the block is low tall and R - L + 1 wide
            best = max(best, area)

    print(best)


main()
