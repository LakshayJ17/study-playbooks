import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    ans = [-1] * n                  # -1 until we find someone bigger
    for i in range(n):
        for j in range(i + 1, n):   # scan to the right of i
            if a[j] > a[i]:
                ans[i] = a[j]       # the first bigger number: stop looking
                break

    print(' '.join(map(str, ans)))


main()
