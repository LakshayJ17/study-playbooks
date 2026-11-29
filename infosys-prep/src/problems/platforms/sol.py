import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    arr = sorted(map(int, data[1:1 + n]))           # arrival times, sorted
    dep = sorted(map(int, data[1 + n:1 + 2 * n]))   # departure times, sorted separately

    i = j = 0
    platforms = best = 0
    while i < n:
        if arr[i] <= dep[j]:        # next event is an arrival (ties: arrival first)
            platforms += 1
            i += 1
            best = max(best, platforms)
        else:                       # next event is a departure
            platforms -= 1
            j += 1

    print(best)


main()
