import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    best = a[0]                  # the block must hold at least one number
    for i in range(n):           # every start
        total = 0
        for j in range(i, n):    # every end, moving right
            total += a[j]        # total of the block a[i..j]
            best = max(best, total)

    print(best)


main()
