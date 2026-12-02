# Brute force: from every start day, walk right while cancellations last
import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    days = list(map(int, data[3:3 + m]))

    is_busy = [False] * (n + 1)          # is_busy[d] is True when day d has an obligation
    for d in days:
        is_busy[d] = True

    best = 0
    for start in range(1, n + 1):
        used = 0                         # cancellations used in this run
        end = start                      # the run is days start .. end - 1
        while end <= n:
            if is_busy[end]:
                if used == k:
                    break                # no cancellations left: the run stops here
                used += 1                # cancel this obligation
            end += 1
        best = max(best, end - start)

    print(best)


main()
