import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # value -> how many times it appears
    count = {}
    for x in a:
        count[x] = count.get(x, 0) + 1

    repeated = 0   # different values that appear 2+ times
    once = 0       # values that appear exactly once
    for c in count.values():
        if c > 1:
            repeated += 1
        else:
            once += 1

    print(repeated, once)


main()
