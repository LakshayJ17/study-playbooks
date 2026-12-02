# Brute force: copy the values into an array, reverse each full block of k inside it, print
import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(data[2 + i]) for i in range(n)]

    # n // k full blocks; the last n % k values stay as they are
    for g in range(n // k):
        i = g * k                 # first place of block g
        j = g * k + k - 1         # last place of block g
        while i < j:              # swap the two ends and walk inwards
            a[i], a[j] = a[j], a[i]
            i += 1
            j -= 1

    print(' '.join(map(str, a)))


main()
