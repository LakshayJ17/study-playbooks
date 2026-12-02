import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    inv = 0
    for i in range(n):
        for j in range(i + 1, n):     # every later place j
            if a[i] > a[j]:
                inv += 1              # a bigger number stands before a smaller one
    print(inv)


main()
