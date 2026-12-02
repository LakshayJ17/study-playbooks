import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    evens = []   # copies of the numbers at positions 0, 2, 4, ...
    odds = []    # copies of the numbers at positions 1, 3, 5, ...
    for i in range(n):
        if i % 2 == 0:
            evens.append(a[i])
        else:
            odds.append(a[i])

    even_sum = 0
    for x in evens:
        even_sum += x
    odd_sum = 0
    for x in odds:
        odd_sum += x
    print(even_sum - odd_sum)


main()
