# Brute force: check every number from left to right
import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    ans = -1                       # stays -1 if the target is not in the list
    for i in range(n):
        if a[i] == target:
            ans = i                # found it: remember the index and stop
            break

    print(ans)


main()
