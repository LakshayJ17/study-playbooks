import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    for x in a:                         # each number is a possible answer
        total = 0
        for y in a:                     # count its copies by scanning the whole list
            if y == x:
                total += 1
        if total > n // 2:              # more than half: with n = 7, n // 2 = 3, so 4 or more
            print(x)
            return
    print(-1)


main()
