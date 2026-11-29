import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    even_sum = 0   # positions 0, 2, 4, ...
    odd_sum = 0    # positions 1, 3, 5, ...
    for i in range(n):
        if i % 2 == 0:
            even_sum += a[i]
        else:
            odd_sum += a[i]

    print(even_sum - odd_sum)


main()
