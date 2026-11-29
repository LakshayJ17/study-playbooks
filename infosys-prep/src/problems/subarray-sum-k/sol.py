import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    # prefix total -> how many times we have seen it so far.
    # The 0 stands for "before day 1": it lets a block start at the very first day.
    seen = {0: 1}
    prefix = 0    # total of all days up to and including today
    count = 0
    for x in a:
        prefix += x
        # a block that ends today has total k exactly when an earlier prefix was prefix - k
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1   # store today's prefix for later days

    print(count)


main()
