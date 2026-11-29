"""Stress test for product-except-self: ans[i] = product of all numbers except a[i], without division."""


def gen(rng):
    n = rng.randint(2, 7)
    pick = rng.random()
    if pick < 0.2:
        a = [rng.choice([-30, 30])] * n                      # extremes (and all equal)
    elif pick < 0.5:
        a = [rng.choice([0, 0, 1, 2, -1]) for _ in range(n)]  # zeros are common here
    else:
        a = [rng.randint(-3, 3) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    ans = []
    for i in range(n):
        p = 1
        for j in range(n):
            if j != i:
                p *= a[j]
        ans.append(p)
    return ' '.join(map(str, ans))


def big(rng):
    # n = 10^5; the product of all non-zero numbers must fit in a 64-bit integer, so most numbers are 1 or -1
    n = 100000
    a = [rng.choice([1, -1]) for _ in range(n)]
    for _ in range(30):
        a[rng.randrange(n)] = rng.choice([2, -2])
    for _ in range(10):
        a[rng.randrange(n)] = rng.choice([3, -3])
    return f"{n}\n{' '.join(map(str, a))}\n"
