import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    for _ in range(k - 1):             # remove the biggest number, k - 1 times
        big = 0                        # index of the biggest number left
        for i in range(1, len(a)):
            if a[i] > a[big]:
                big = i
        a.pop(big)

    print(max(a))                      # the biggest one left is the k-th biggest


main()
