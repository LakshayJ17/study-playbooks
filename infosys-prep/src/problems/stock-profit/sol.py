import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = list(map(int, data[1:1 + n]))

    min_price = price[0]   # cheapest price seen so far: the best day to have bought
    best = 0               # not trading at all gives profit 0
    for p in price[1:]:    # p = today's price, from day 2 onwards
        # sell today, having bought on the cheapest earlier day
        best = max(best, p - min_price)
        # today may become the cheapest day to buy for a later sale
        min_price = min(min_price, p)

    print(best)


main()
