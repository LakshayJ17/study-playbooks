import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    exp = int(data[1])
    power = list(map(int, data[2:2 + n]))
    bonus = list(map(int, data[2 + n:2 + 2 * n]))

    # keep each monster's power and bonus together, then sort by power
    monsters = sorted(zip(power, bonus))

    beaten = 0
    for p, b in monsters:
        if exp < p:          # too weak for this one, so too weak for every stronger one
            break
        exp += b             # win: collect the bonus
        beaten += 1

    print(beaten)


main()
