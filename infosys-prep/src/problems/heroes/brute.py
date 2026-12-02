# Brute force: for removed = 0, 1, 2, ... play the whole battle fight by fight.


def heroes_win(m, health, line):
    # play the battle fight by fight, exactly as the rules say
    line = list(line)                  # a copy: fights change the villains' health
    i = 0                              # position of the villain fighting now
    heroes_left = m
    hero_health = health               # health of the hero fighting now
    while i < len(line) and heroes_left > 0:
        if hero_health > line[i]:      # villain dies, hero keeps the rest
            hero_health -= line[i]
            i += 1
        elif hero_health < line[i]:    # hero dies, villain keeps the rest
            line[i] -= hero_health
            heroes_left -= 1
            hero_health = health       # the next hero steps in
        else:                          # equal: both die
            i += 1
            heroes_left -= 1
            hero_health = health
    return i == len(line)              # win if every villain is dead


n, m, health = map(int, input().split())     # n = how many villains, m = how many heroes
villains = list(map(int, input().split()))

# try 0, 1, 2, ... removals from the front; the first that wins is the answer
for removed in range(n + 1):
    if heroes_win(m, health, villains[removed:]):
        print(removed)
        break
