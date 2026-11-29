import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    prefix = 0     # total of a[0..i], the numbers up to and including the current one
    low = 0        # smallest prefix total seen BEFORE the current number (0 = nothing taken yet)
    best = a[0]
    for x in a:
        prefix += x
        # block ending here = prefix minus some earlier prefix; subtract the smallest one
        best = max(best, prefix - low)
        low = min(low, prefix)   # only now may this prefix be used, so the block is never empty

    print(best)


main()
