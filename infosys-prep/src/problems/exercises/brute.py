import sys


def fewest(drain, i, energy):
    # fewest uses of drain[i], drain[i + 1], ... that bring energy to 0 or less (None if impossible)
    if i == len(drain):
        return 0 if energy <= 0 else None      # tired at the end of this plan, or not
    best = None
    for times in range(3):                     # do exercise i 0, 1 or 2 times
        rest = fewest(drain, i + 1, energy - times * drain[i])
        if rest is not None and (best is None or times + rest < best):
            best = times + rest                # a plan with fewer exercises than before
    return best


def main():
    data = sys.stdin.read().split()
    energy = int(data[0])
    n = int(data[1])
    drain = list(map(int, data[2:2 + n]))

    best = fewest(drain, 0, energy)
    print(best if best is not None else -1)


main()
