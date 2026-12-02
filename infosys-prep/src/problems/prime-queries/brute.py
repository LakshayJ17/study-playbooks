# Brute force: for each query, test every number from l to r by trying its divisors
import sys


def is_prime(x):
    if x < 2:
        return False                  # 0 and 1 are not prime
    d = 2
    while d * d <= x:                 # a divisor bigger than sqrt(x) pairs with one smaller than it
        if x % d == 0:
            return False              # d divides x, so x is not prime
        d += 1
    return True


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        count = 0
        for x in range(l, r + 1):     # walk every number in the range
            if is_prime(x):
                count += 1
        out.append(count)
    print('\n'.join(map(str, out)))


main()
