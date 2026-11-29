"""Stress test for reverse-words: print the words of one line in reverse order, single spaces, no spaces at the ends."""


def gen(rng):
    pick = rng.random()
    if pick < 0.2:
        pool = ['a']                                  # every word the same
    elif pick < 0.4:
        pool = ['x', 'yy', '7', 'hi!', 'a,b']         # short words, digits and signs
    else:
        pool = ['the', 'sky', 'is', 'blue', 'Infosys', 'go', '2024', 'ok.']
    count = rng.randint(1, 7)
    line = ' ' * rng.randint(0, 3)                    # maybe spaces at the start
    for w in range(count):
        line += rng.choice(pool)
        if w < count - 1:
            line += ' ' * rng.randint(1, 4)           # one or more spaces between words
    line += ' ' * rng.randint(0, 3)                   # maybe spaces at the end
    return line + '\n'


def brute(inp):
    line = inp.split('\n')[0]
    # collect the words by reading one character at a time
    words, cur = [], ''
    for ch in line + ' ':
        if ch == ' ':
            if cur:
                words.append(cur)
            cur = ''
        else:
            cur += ch
    return ' '.join(reversed(words))


def big(rng):
    # a line of about 10^5 characters: many short words with gaps of 1 to 3 spaces
    parts = []
    size = 0
    while size < 99000:
        w = ''.join(rng.choice('abcdefghij') for _ in range(rng.randint(1, 3)))
        gap = ' ' * rng.randint(1, 3)
        parts.append(w + gap)
        size += len(w) + len(gap)
    return '  ' + ''.join(parts) + '\n'
