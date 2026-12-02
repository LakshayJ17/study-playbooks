import sys


def heroes_win(m, h, line):
    # play the battle fight by fight, exactly as the rules say
    line = list(line)              # a copy: fights change the villains' health
    i = 0                          # the villain fighting now
    heroes_left = m
    hp = h                         # health of the hero fighting now
    while i < len(line) and heroes_left > 0:
        if hp > line[i]:           # villain dies, hero keeps the rest
            hp -= line[i]
            i += 1
        elif hp < line[i]:         # hero dies, villain keeps the rest
            line[i] -= hp
            heroes_left -= 1
            hp = h
        else:                      # equal: both die
            i += 1
            heroes_left -= 1
            hp = h
    return i == len(line)          # win if every villain is dead


def main():
    data = sys.stdin.read().split()
    n, m, h = int(data[0]), int(data[1]), int(data[2])
    villains = list(map(int, data[3:3 + n]))

    # try 0, 1, 2, ... removals from the front; the first that wins is the answer
    for removed in range(n + 1):
        if heroes_win(m, h, villains[removed:]):
            print(removed)
            return


main()
