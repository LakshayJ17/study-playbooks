"""Stress test for next-greater: for each number, the first strictly bigger number to its right."""


def gen(rng):
    n = rng.randint(1, 10)
    top = rng.choice([2, 5, 10**9])
    a = [rng.randint(-top, top) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, a))}\n"


def brute(inp):
    nums = list(map(int, inp.split()))
    n, a = nums[0], nums[1:]
    ans = []
    for i in range(n):
        found = -1
        for j in range(i + 1, n):                # scan right for the first bigger one
            if a[j] > a[i]:
                found = a[j]
                break
        ans.append(found)
    return ' '.join(map(str, ans))


def big(rng):
    n = 100000
    a = sorted((rng.randint(1, 10**9) for _ in range(n)), reverse=True)   # decreasing: the stack grows to n
    return f"{n}\n{' '.join(map(str, a))}\n"
