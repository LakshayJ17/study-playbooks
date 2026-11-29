import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = list(map(int, data[1:1 + n]))

    best = 0   # not trading at all gives profit 0
    cur = 0    # best profit of a trade that sells today (the best block of changes ending today)
    for i in range(1, n):
        change = price[i] - price[i - 1]   # what holding the crate from yesterday to today earns
        cur = max(change, cur + change)    # buy yesterday (start fresh), or keep the earlier buy
        best = max(best, cur)

    print(best)


main()
