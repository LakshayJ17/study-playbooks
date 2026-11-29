import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    days = list(map(int, data[3:3 + m]))

    is_busy = [False] * (n + 1)     # is_busy[d] is True when day d has an obligation
    for d in days:
        is_busy[d] = True           # a repeated day is simply marked again

    best = 0
    left = 1                        # the window is the days left .. right
    used = 0                        # cancellations needed inside the window
    for right in range(1, n + 1):
        if is_busy[right]:
            used += 1               # this busy day must be cancelled to keep the run going
        while used > k:             # too many: drop days from the left until we are back to k
            if is_busy[left]:
                used -= 1
            left += 1
        best = max(best, right - left + 1)

    print(best)


main()
