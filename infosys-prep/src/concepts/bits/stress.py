"""Stress test for the bits template: binary form, set-bit count and power-of-two test of each number, then the XOR of all."""


def gen(rng):
    n = rng.choice([1, 1, 2, 3, 4, 6])
    pool = [0, 1, 2, 3, 4, 7, 8, 1023, 1024, 2**30, 2**31 - 1, 2**31, 2**32, 10**9, 10**18, 2**62, 2**63 - 1]
    nums = []
    for _ in range(n):
        r = rng.random()
        if r < 0.4:
            nums.append(rng.randint(0, 20))
        elif r < 0.7:
            nums.append(rng.choice(pool))
        else:
            nums.append(rng.randint(0, 10**18))
    if rng.random() < 0.2:
        nums = [nums[0]] * n                         # all equal: pairs cancel in the XOR
    return f"{n}\n{' '.join(map(str, nums))}\n"


def brute(inp):
    t = list(map(int, inp.split()))
    n, nums = t[0], t[1:1 + t[0]]
    out, total = [], 0
    for x in nums:
        digits, y = '', x                            # divide by 2, collect remainders
        while y > 0:
            digits = str(y % 2) + digits
            y //= 2
        binary = digits or '0'
        ones = binary.count('1')
        power = any(x == 2 ** k for k in range(64))
        out.append(f"{x} {binary} {ones} {'YES' if power else 'NO'}")
        total = total ^ x
    out.append(f"XOR {total}")
    return '\n'.join(out)


def big(rng):
    n = 100000
    nums = [rng.randint(0, 10**18) for _ in range(n)]
    return f"{n}\n{' '.join(map(str, nums))}\n"
