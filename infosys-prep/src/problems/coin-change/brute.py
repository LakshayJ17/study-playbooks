import sys


def fewest(coins, i, left):
    # fewest coins that make exactly `left` using coins[i], coins[i + 1], ... (None if impossible)
    if i == len(coins):
        return 0 if left == 0 else None
    best = None
    for times in range(left // coins[i] + 1):        # take 0, 1, 2, ... copies of coins[i]
        rest = fewest(coins, i + 1, left - times * coins[i])
        if rest is not None and (best is None or times + rest < best):
            best = times + rest                      # a mix with fewer coins than before
    return best


def main():
    data = sys.stdin.read().split()
    n, amount = int(data[0]), int(data[1])
    coins = list(map(int, data[2:2 + n]))

    best = fewest(coins, 0, amount)
    print(best if best is not None else -1)


main()
