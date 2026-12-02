# Brute force: try every buy day i with every later sell day j
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = list(map(int, data[1:1 + n]))

    best = 0                          # not trading at all gives profit 0
    for i in range(n):                # buy on day i
        for j in range(i + 1, n):     # sell on a later day j
            best = max(best, price[j] - price[i])

    print(best)


main()
