# Another way: no % test. Jump straight to the even positions (step 2 from 0), then to the odd ones (step 2 from 1).
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    even_sum = 0
    for i in range(0, n, 2):     # i = 0, 2, 4, ...
        even_sum += a[i]

    odd_sum = 0
    for i in range(1, n, 2):     # i = 1, 3, 5, ...
        odd_sum += a[i]

    print(even_sum - odd_sum)


main()
