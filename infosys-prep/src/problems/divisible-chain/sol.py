import sys

MOD = 10000   # the modulus reported for this problem; check your statement


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])

    # ways[v] = number of valid arrays of the current length that END with value v
    ways = [0] + [1] * n          # length 1: every single value is one array

    for step in range(1, k):      # grow the arrays one element at a time (k - 1 times)
        new_ways = [0] * (n + 1)
        for v in range(1, n + 1):
            if ways[v] == 0:
                continue
            # the next element must be a multiple of v: v, 2v, 3v, ...
            for m in range(v, n + 1, v):
                new_ways[m] = (new_ways[m] + ways[v]) % MOD
        ways = new_ways

    total = sum(ways) % MOD       # every array ends with some value v
    print(total)


main()
