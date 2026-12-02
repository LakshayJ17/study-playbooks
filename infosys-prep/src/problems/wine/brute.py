# Brute force: carry one bottle at a time, from the leftmost seller to the leftmost buyer
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    work = 0
    while True:
        i = 0
        while i < n and a[i] <= 0:      # the leftmost house that still wants a bottle
            i += 1
        if i == n:
            break                       # nobody wants bottles any more
        j = 0
        while a[j] >= 0:                # the leftmost house that still has a bottle to sell
            j += 1
        a[i] -= 1                       # one bottle walks from house j to house i
        a[j] += 1
        work += abs(i - j)              # it crosses |i - j| gaps

    print(work)


main()
