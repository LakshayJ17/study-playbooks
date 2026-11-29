import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    count = {}                          # value -> how many times it appears
    for x in a:
        count[x] = count.get(x, 0) + 1

    for x in count:
        if count[x] > n // 2:           # more than half: with n = 7, n // 2 = 3, so 4 or more
            print(x)
            return                      # only one value can be more than half
    print(-1)


main()
