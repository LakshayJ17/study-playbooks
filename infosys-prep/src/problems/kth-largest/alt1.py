import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    a.sort()                 # smallest first, so the biggest is at place n-1
    print(a[n - k])          # the 1st biggest is at n-1, the 2nd at n-2, ..., the k-th at n-k


main()
