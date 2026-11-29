import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    w = 0                                  # the next place that should receive a non-zero number
    for i in range(n):                     # pass 1: copy every non-zero down, keeping its order
        if a[i] != 0:
            a[w] = a[i]
            w += 1

    for i in range(w, n):                  # pass 2: whatever is left after place w-1 must be zeros
        a[i] = 0

    print(' '.join(map(str, a)))


main()
