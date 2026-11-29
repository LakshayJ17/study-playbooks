"""Stress test for coin-change: fewest coins (unlimited supply) that add up to amount, or -1."""


def gen(rng):
    n = rng.randint(1, 4)
    coins = [rng.randint(1, 12) for _ in range(n)]
    amount = rng.choice([0, rng.randint(1, 30), rng.randint(1, 30)])
    return f"{n} {amount}\n{' '.join(map(str, coins))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, amount, coins = nums[0], nums[1], nums[2:]
    best = None

    def go(i, left, used):
        # decide how many copies of coins[i] to take (0, 1, 2, ...), then move on
        nonlocal best
        if i == n:
            if left == 0 and (best is None or used < best):
                best = used
            return
        for times in range(left // coins[i] + 1):
            go(i + 1, left - times * coins[i], used + times)

    go(0, amount, 0)
    return str(best if best is not None else -1)


def big(rng):
    n = 100
    coins = [rng.randint(2, 10000) for _ in range(n)]
    coins[0] = 9973        # a prime coin, so amounts are hard
    return f"{n} 10000\n{' '.join(map(str, coins))}\n"
