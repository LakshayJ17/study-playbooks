import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    fewest = n                                  # changing every number always works
    for j in range(n):                          # try the mountain that keeps position j unchanged
        c = a[j] - min(j, n - 1 - j)            # that mountain's end value
        changes = 0
        for i in range(n):                      # compare every position with that mountain
            if a[i] != c + min(i, n - 1 - i):
                changes += 1
        fewest = min(fewest, changes)
    print(fewest)


main()
