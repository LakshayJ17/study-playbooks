import sys


def main():
    data = sys.stdin.read().split()
    n, m, h = int(data[0]), int(data[1]), int(data[2])
    villains = list(map(int, data[3:3 + n]))

    # total health of all heroes together
    hero_total = m * h

    # every fight takes the same amount from both sides,
    # so the heroes lose exactly sum(villains) health in total.
    # they win if that sum is at most hero_total.
    remaining = sum(villains)
    removed = 0
    while remaining > hero_total:      # too strong: drop the front villain
        remaining -= villains[removed]
        removed += 1

    print(removed)


main()
