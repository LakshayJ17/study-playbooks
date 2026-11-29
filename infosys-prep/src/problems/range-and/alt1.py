# Another way: R & (R - 1) switches off the lowest 1 bit of R. Keep doing it while R is still bigger than L.
import sys


def main():
    data = sys.stdin.read().split()
    L, R = int(data[0]), int(data[1])

    # while R > L, the range holds R - 1, so the lowest 1 bit of R cannot survive the AND
    while R > L:
        R &= R - 1

    print(R)


main()
