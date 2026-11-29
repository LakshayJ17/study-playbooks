import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))

    left_max = [0] * n     # left_max[i] = tallest wall from 0 to i
    right_max = [0] * n    # right_max[i] = tallest wall from i to n - 1
    left_max[0] = h[0]
    for i in range(1, n):                  # fill left to right
        left_max[i] = max(left_max[i - 1], h[i])
    right_max[n - 1] = h[n - 1]
    for i in range(n - 2, -1, -1):         # fill right to left
        right_max[i] = max(right_max[i + 1], h[i])

    water = 0
    for i in range(n):
        # the shorter of the two tallest walls sets the water level above spot i
        water += min(left_max[i], right_max[i]) - h[i]

    print(water)


main()
