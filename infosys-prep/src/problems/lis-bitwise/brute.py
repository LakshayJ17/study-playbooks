import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    def can_follow(x, y):
        # y may come right after x: strictly bigger, and the bitwise rule holds
        return x < y and (x & y) * 2 < (x | y)

    def longest_from(i):
        # try every valid next neighbour j and go deeper; nothing is saved,
        # so every valid chain that starts at i is walked one by one
        result = 1                        # a[i] alone is a chain
        for j in range(i + 1, n):
            if can_follow(a[i], a[j]):
                result = max(result, 1 + longest_from(j))
        return result

    best = 0
    for i in range(n):                    # a chain can start anywhere
        best = max(best, longest_from(i))

    print(best)


main()
