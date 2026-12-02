# Brute force: for each place i, multiply all the other numbers together
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    ans = [0] * n
    for i in range(n):
        prod = 1
        for j in range(n):
            if j != i:                   # skip a[i] itself
                prod *= a[j]
        ans[i] = prod

    print(' '.join(map(str, ans)))


main()
