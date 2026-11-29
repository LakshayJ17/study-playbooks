import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    cur = a[0]    # best total of a block that ends at the current number
    best = a[0]   # best total seen anywhere so far
    for x in a[1:]:   # a[0] is already used, so start at the second number
        # either extend the previous block or start a new block at x
        cur = max(x, cur + x)
        best = max(best, cur)

    print(best)


main()
