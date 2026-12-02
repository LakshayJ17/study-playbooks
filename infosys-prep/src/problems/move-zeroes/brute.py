import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    changed = True
    while changed:                                 # repeat whole passes until nothing moves
        changed = False
        for i in range(n - 1):
            if a[i] == 0 and a[i + 1] != 0:
                a[i], a[i + 1] = a[i + 1], a[i]    # the 0 steps one place to the right
                changed = True

    print(' '.join(map(str, a)))


main()
