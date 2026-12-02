import sys


def best(exp, power, bonus, used):
    # try every monster we can beat right now as the next fight
    most = 0
    for i in range(len(power)):
        if not used[i] and exp >= power[i]:
            used[i] = True
            most = max(most, 1 + best(exp + bonus[i], power, bonus, used))
            used[i] = False      # undo the choice, so the next choice starts fresh
    return most


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    exp = int(data[1])
    power = list(map(int, data[2:2 + n]))
    bonus = list(map(int, data[2 + n:2 + 2 * n]))

    used = [False] * n       # used[i] is True once monster i is beaten on this path
    print(best(exp, power, bonus, used))


main()
