import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    w = 0                                  # the next place that should receive a non-zero number
    for i in range(n):
        if a[i] != 0:
            a[w], a[i] = a[i], a[w]        # the non-zero moves down to place w, the zero at w moves up to i
            w += 1                         # places 0 .. w-1 now hold the non-zeros, in their old order

    print(' '.join(map(str, a)))


main()
