"""Stress test for monster: beat as many monsters as possible, fighting them in any order."""
from itertools import permutations


def gen(rng):
    n = rng.randint(1, 6)
    top = rng.choice([5, 20, 10**9])
    exp = rng.randint(0, top)
    power = [rng.randint(0, top) for _ in range(n)]
    bonus = [rng.randint(0, top) for _ in range(n)]
    return f"{n}\n{exp}\n{' '.join(map(str, power))}\n{' '.join(map(str, bonus))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, exp = nums[0], nums[1]
    power, bonus = nums[2:2 + n], nums[2 + n:2 + 2 * n]
    best = 0
    for order in permutations(range(n)):         # every order of the monsters
        e, beaten = exp, 0
        for i in order:
            if e >= power[i]:                     # skipping a monster we cannot beat yet is allowed
                e += bonus[i]
                beaten += 1
        best = max(best, beaten)
    return str(best)


def big(rng):
    n = 100000
    power = [rng.randint(1, 10**9) for _ in range(n)]
    bonus = [rng.randint(0, 10**9) for _ in range(n)]
    return f"{n}\n{10**9}\n{' '.join(map(str, power))}\n{' '.join(map(str, bonus))}\n"
