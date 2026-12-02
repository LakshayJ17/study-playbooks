# Brute force: for each train, count the trains standing at the station when it arrives
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    arr = list(map(int, data[1:1 + n]))
    dep = list(map(int, data[1 + n:1 + 2 * n]))

    best = 0
    for i in range(n):                    # look at the moment train i arrives
        platforms = 0
        for j in range(n):                # is train j at the station at time arr[i]?
            if arr[j] <= arr[i] <= dep[j]:
                platforms += 1
        best = max(best, platforms)       # the busiest arrival moment so far

    print(best)


main()
