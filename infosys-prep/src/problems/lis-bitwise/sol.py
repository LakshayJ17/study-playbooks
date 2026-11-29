import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # (x & y) * 2 < (x | y) holds exactly when x and y have different highest bits.
    # So a valid chain is one where the bit length strictly increases.
    best = [0] * 64          # best[L] = longest chain ending with a number of bit length L

    for x in a:
        L = x.bit_length()   # e.g. 12 -> 4, 2 -> 2, 0 -> 0
        cur = 1 + max(best[:L], default=0)   # extend the best chain with a smaller bit length
        best[L] = max(best[L], cur)

    print(max(best))


main()
