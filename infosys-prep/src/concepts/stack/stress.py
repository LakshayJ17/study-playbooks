"""Stress test for the stack template: print YES if the bracket string is balanced, else NO."""


def gen(rng):
    kind = rng.randint(1, 3)
    if kind == 1:                                   # build a balanced string, maybe damage it
        out = []
        for _ in range(rng.randint(1, 5)):
            o, c = rng.choice(['()', '[]', '{}'])
            inner = ''.join(rng.choice(['()', '[]', '{}']) for _ in range(rng.randint(0, 2)))
            out.append(o + inner + c)
        s = list(''.join(out))
        if rng.random() < 0.5:
            s[rng.randrange(len(s))] = rng.choice('()[]{}')
        s = ''.join(s)
    elif kind == 2:                                 # all the same character
        s = rng.choice('()[]{}') * rng.randint(1, 6)
    else:
        s = ''.join(rng.choice('()[]{}') for _ in range(rng.randint(1, 10)))
    return s + "\n"


def brute(inp):
    s = inp.strip()
    # Keep deleting an adjacent matching pair; a balanced string disappears completely.
    while True:
        t = s.replace('()', '').replace('[]', '').replace('{}', '')
        if t == s:
            break
        s = t
    return "YES" if s == "" else "NO"


def big(rng):
    half = 500000
    return '(' * half + ')' * half + "\n"           # 10^6 brackets, deepest possible stack
