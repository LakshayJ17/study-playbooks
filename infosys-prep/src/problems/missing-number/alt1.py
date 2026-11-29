import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:n]))      # the n - 1 numbers we were given

    xor = 0
    for v in range(1, n + 1):          # mix in every number from 1 to n
        xor ^= v
    for x in a:                        # mix in every number we got: each one cancels its twin from 1..n
        xor ^= x

    print(xor)                         # only the missing number has no twin, so it is what is left


main()
