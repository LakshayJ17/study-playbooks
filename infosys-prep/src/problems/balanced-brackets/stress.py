"""Stress test for balanced-brackets: print YES if every bracket is closed by its partner in the right order."""


def balanced(rng, pairs):
    # a random balanced string with this many pairs
    if pairs == 0:
        return ''
    inside = rng.randint(0, pairs - 1)
    o, c = rng.choice(['()', '[]', '{}'])
    return o + balanced(rng, inside) + c + balanced(rng, pairs - 1 - inside)


def gen(rng):
    r = rng.random()
    if r < 0.4:
        s = balanced(rng, rng.randint(1, 5))
    elif r < 0.6:
        s = balanced(rng, rng.randint(1, 5))
        i = rng.randrange(len(s))                       # break one character
        s = s[:i] + rng.choice('()[]{}') + s[i + 1:]
    else:
        s = ''.join(rng.choice('()[]{}') for _ in range(rng.randint(1, 10)))
    return s + '\n'


def brute(inp):
    # delete side-by-side pairs again and again; balanced means nothing is left
    s = inp.strip()
    while True:
        t = s.replace('()', '').replace('[]', '').replace('{}', '')
        if t == s:
            break
        s = t
    return 'YES' if s == '' else 'NO'


def big(rng):
    # 50,000 openers, then their closers in reverse order: balanced, and the stack grows to 50,000
    opens = [rng.choice('([{') for _ in range(50000)]
    close = {'(': ')', '[': ']', '{': '}'}
    return ''.join(opens) + ''.join(close[o] for o in reversed(opens)) + '\n'
