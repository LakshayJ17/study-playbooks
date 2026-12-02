# Brute force: try every start i, move the end j right with a running total
import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))

    count = 0
    for i in range(n):                # the stretch starts on day i
        total = 0                     # total of days i..j
        for j in range(i, n):         # the stretch ends on day j
            total += a[j]
            if total == k:
                count += 1

    print(count)


main()
