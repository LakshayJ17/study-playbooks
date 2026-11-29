"""Stress test for sort-colors: print the 0s, 1s and 2s in sorted order."""


def gen(rng):
    n = rng.randint(1, 10)
    pick = rng.random()
    if pick < 0.2:
        a = [rng.randint(0, 2)] * n                       # all equal
    elif pick < 0.4:
        two = rng.sample([0, 1, 2], 2)
        a = [rng.choice(two) for _ in range(n)]           # only two of the three values
    else:
        a = [rng.randint(0, 2) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    # selection sort: the slow, plainly correct way
    for i in range(n):
        m = i
        for j in range(i + 1, n):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
    return ' '.join(map(str, a))


def big(rng):
    n = 100000
    a = [rng.randint(0, 2) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
