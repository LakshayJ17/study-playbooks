# Brute force: for every window, scan its k numbers for the biggest
import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    out = []
    for start in range(n - k + 1):        # the window is a[start .. start + k - 1]
        biggest = a[start]
        for j in range(start + 1, start + k):
            if a[j] > biggest:
                biggest = a[j]
        out.append(biggest)

    print(' '.join(map(str, out)))


main()
