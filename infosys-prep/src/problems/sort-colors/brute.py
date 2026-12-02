# Brute force: selection sort, putting the smallest remaining number into each place
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    for i in range(n):
        min_at = i                         # place of the smallest number in a[i .. n-1]
        for j in range(i + 1, n):
            if a[j] < a[min_at]:
                min_at = j
        a[i], a[min_at] = a[min_at], a[i]  # put that smallest number at place i

    print(' '.join(map(str, a)))


main()
