# Brute force: for every spot, scan left and right for the tallest walls
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    water = 0
    for i in range(n):
        left_max = 0
        for j in range(0, i + 1):          # tallest wall from 0 to i
            left_max = max(left_max, h[j])
        right_max = 0
        for j in range(i, n):              # tallest wall from i to n - 1
            right_max = max(right_max, h[j])
        water += min(left_max, right_max) - h[i]   # the lower side sets the level

    print(water)


main()
