import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    i = 0       # the leftmost house that still wants to buy
    j = 0       # the leftmost house that still has bottles to sell
    work = 0
    while True:
        while i < n and a[i] <= 0:
            i += 1
        while j < n and a[j] >= 0:
            j += 1
        if i == n or j == n:
            break                         # everyone is served (buying and selling balance)
        moved = min(a[i], -a[j])          # bottles carried from house j to house i
        work += moved * abs(i - j)        # each bottle walks |i - j| gaps
        a[i] -= moved                     # house i needs fewer now
        a[j] += moved                     # house j has fewer left to sell

    print(work)


main()
