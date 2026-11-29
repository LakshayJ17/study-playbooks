import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    left = [1] * n                       # left[i] = product of everything BEFORE place i (1 if nothing is before)
    for i in range(1, n):
        left[i] = left[i - 1] * a[i - 1]

    right = [1] * n                      # right[i] = product of everything AFTER place i (1 if nothing is after)
    for i in range(n - 2, -1, -1):
        right[i] = right[i + 1] * a[i + 1]

    ans = [0] * n
    for i in range(n):
        ans[i] = left[i] * right[i]      # (everything before i) times (everything after i)

    print(' '.join(map(str, ans)))


main()
