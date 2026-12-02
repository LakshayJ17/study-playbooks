# Brute force: try doing every exercise 0, 1 or 2 times (all 3^n plans) and keep the fewest that makes you tired


def fewest(i, energy):
    # fewest uses of drains[i], drains[i + 1], ... that bring energy to 0 or less (None if impossible)
    if i == len(drains):
        return 0 if energy <= 0 else None      # tired at the end of this plan, or not
    best = None
    for times in range(3):                     # do exercise i 0, 1 or 2 times
        rest = fewest(i + 1, energy - times * drains[i])
        if rest is not None and (best is None or times + rest < best):
            best = times + rest                # a plan with fewer exercises than before
    return best


energy, n = map(int, input().split())
drains = list(map(int, input().split()))

best = fewest(0, energy)
print(best if best is not None else -1)
