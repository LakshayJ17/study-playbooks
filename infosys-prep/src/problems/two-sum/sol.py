import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    seen = {}    # value -> how many times it appeared to the LEFT of the current card
    pairs = 0
    for x in a:
        need = k - x                      # the partner that x is looking for
        pairs += seen.get(need, 0)        # every earlier copy of need makes one pair with x
        seen[x] = seen.get(x, 0) + 1      # add x only now, so x never pairs with itself

    print(pairs)


main()
