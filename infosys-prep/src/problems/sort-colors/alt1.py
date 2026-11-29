import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    # pass 1: count the 0s, 1s and 2s
    count = [0, 0, 0]
    for x in a:
        count[x] += 1

    # pass 2: write count[0] zeros, then count[1] ones, then count[2] twos
    i = 0
    for value in range(3):
        for _ in range(count[value]):
            a[i] = value
            i += 1

    print(' '.join(map(str, a)))


main()
