# Brute force: delete each copy of d in turn and keep the biggest result
import sys


def main():
    data = sys.stdin.read().split()
    num, d = data[0], data[1]

    best = ""
    for i in range(len(num)):
        if num[i] == d:
            candidate = num[:i] + num[i + 1:]    # num without position i
            # all candidates have the same length, so comparing them as strings is fair
            if candidate > best:
                best = candidate

    print(best)


main()
