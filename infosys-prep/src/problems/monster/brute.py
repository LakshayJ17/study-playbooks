# Brute force: try every order of fights and keep the most wins


def most_wins(experience, powers, bonuses, used):
    # the most monsters we can still beat, starting with this experience
    most = 0
    for i in range(len(powers)):
        if not used[i] and experience >= powers[i]:   # we can beat monster i next
            used[i] = True
            most = max(most, 1 + most_wins(experience + bonuses[i], powers, bonuses, used))
            used[i] = False      # undo the choice, so the next choice starts fresh
    return most


n = int(input())                              # n = how many monsters
experience = int(input())
powers = list(map(int, input().split()))
bonuses = list(map(int, input().split()))

used = [False] * n                            # used[i] is True once monster i is beaten on this path
print(most_wins(experience, powers, bonuses, used))
