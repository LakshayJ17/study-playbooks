n = int(input())                              # n = how many monsters
experience = int(input())                     # our starting experience
powers = list(map(int, input().split()))      # the power of each monster
bonuses = list(map(int, input().split()))     # the bonus of each monster

# zip pairs each power with its own bonus; sorted orders the pairs by power, weakest first
monsters = sorted(zip(powers, bonuses))

beaten = 0
for power, bonus in monsters:
    if experience < power:   # too weak for this one, so too weak for every stronger one after it
        break
    experience += bonus      # win: collect the bonus
    beaten += 1

print(beaten)
