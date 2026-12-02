# Brute force: try every number of copies of each coin and keep the mix with the fewest coins


def fewest_from(i, left):
    # the fewest coins that make exactly 'left' using coins[i], coins[i + 1], ... (None if impossible)
    if i == len(coins):
        return 0 if left == 0 else None
    best = None
    for copies in range(left // coins[i] + 1):       # take 0, 1, 2, ... copies of coins[i]
        rest = fewest_from(i + 1, left - copies * coins[i])
        if rest is not None and (best is None or copies + rest < best):
            best = copies + rest                     # a mix with fewer coins than before
    return best


n, amount = map(int, input().split())
coins = list(map(int, input().split()))

best = fewest_from(0, amount)
print(best if best is not None else -1)
