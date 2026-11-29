"""Stress test for heroes: fewest villains to remove from the front so the heroes win. brute() plays every fight."""


def gen(rng):
    n = rng.randint(1, 7)
    m = rng.randint(1, 4)
    h = rng.randint(1, 6)
    top = rng.choice([1, 3, 6, 10])                # top = 1 makes every villain equal
    v = [rng.randint(1, top) for _ in range(n)]
    return f"{n} {m} {h}\n{' '.join(map(str, v))}\n"


def heroes_win(m, h, villains):
    """Play the battle fight by fight, exactly as the rules say."""
    villains = list(villains)
    idx, heroes_left, hp = 0, m, h
    while idx < len(villains) and heroes_left > 0:
        v = villains[idx]
        if hp > v:                     # villain dies, hero keeps hp - v
            hp -= v
            idx += 1
        elif hp < v:                   # hero dies, villain keeps v - hp
            villains[idx] = v - hp
            heroes_left -= 1
            hp = h
        else:                          # both die
            idx += 1
            heroes_left -= 1
            hp = h
    return idx == len(villains)        # heroes win if every villain is dead


def brute(inp):
    nums = list(map(int, inp.split()))
    n, m, h, v = nums[0], nums[1], nums[2], nums[3:]
    for r in range(n + 1):             # try 0, 1, 2, ... removals; the first that wins is the answer
        if heroes_win(m, h, v[r:]):
            return str(r)
    return str(n)


def big(rng):
    # n = 2 * 10^5 villains of health up to 10^9 against one hero: almost every villain must go
    n = 200000
    v = [rng.randint(1, 10**9) for _ in range(n)]
    return f"{n} 1 1000000000\n{' '.join(map(str, v))}\n"
