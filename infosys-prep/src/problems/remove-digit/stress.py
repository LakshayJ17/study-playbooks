"""Stress test for remove-digit: delete one copy of d so that the number left is as big as possible."""


def gen(rng):
    length = rng.randint(2, 10)
    digits = rng.choice(["12", "123", "19", "5", "123456789"])        # few different digits -> many ties
    num = "".join(rng.choice(digits) for _ in range(length))
    d = rng.choice(num)
    return f"{num} {d}\n"


def brute(inp):
    num, d = inp.split()
    # try deleting every copy of d; all results have the same length, so int() compares them correctly
    return str(max(int(num[:i] + num[i + 1:]) for i in range(len(num)) if num[i] == d))


def big(rng):
    num = "".join(rng.choice("123456789") for _ in range(100))
    return f"{num} {num[rng.randrange(100)]}\n"
