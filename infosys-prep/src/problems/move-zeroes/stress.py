"""Stress test for move-zeroes: move every 0 to the end, keeping the order of the other numbers."""


def gen(rng):
    n = rng.randint(1, 10)
    pick = rng.choice([[0], [0, 0, 1, 2, -3], [0, 5], [7, -7, 1000000000, -1000000000, 0]])
    a = [rng.choice(pick) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    # bubble each zero one step to the right while the next number is not a zero (slow but plainly correct)
    changed = True
    while changed:
        changed = False
        for i in range(n - 1):
            if a[i] == 0 and a[i + 1] != 0:
                a[i], a[i + 1] = a[i + 1], a[i]
                changed = True
    return ' '.join(map(str, a))


def big(rng):
    n = 100000
    a = [0 if rng.random() < 0.4 else rng.randint(-10**9, 10**9) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"
