import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))     # already sorted, smallest first
    target = int(data[1 + n])

    L, R = 0, n - 1
    while L < R:
        s = a[L] + a[R]
        if s == target:
            print(L, R)
            return
        if s > target:
            R -= 1      # too big: a[R] cannot pair with anyone, drop it
        else:
            L += 1      # too small: a[L] cannot pair with anyone, drop it
    print(-1)


main()
