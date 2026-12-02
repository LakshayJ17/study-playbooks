n, m, health = map(int, input().split())     # n = how many villains, m = how many heroes, health = each hero's health
villains = list(map(int, input().split()))    # the health of each villain, front of the line first

hero_total = m * health                       # total health of all heroes together

# Every fight takes the same amount from both sides,
# so the heroes lose exactly sum(villains) health in total.
# They win if that sum is at most hero_total.
remaining = sum(villains)                     # total health of the villains still in the line
removed = 0                                   # how many villains we took from the front
while remaining > hero_total:                 # too strong: remove the front villain
    remaining -= villains[removed]
    removed += 1

print(removed)
