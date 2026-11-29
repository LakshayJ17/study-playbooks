# Another way: times are HHMM numbers from 0 to 2359, so keep one box per time and do a running total (a difference array).
import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    arr = list(map(int, data[1:1 + n]))
    dep = list(map(int, data[1 + n:1 + 2 * n]))

    change = [0] * 2361               # change[t] = how the number of trains changes at time t
    for i in range(n):
        change[arr[i]] += 1           # from arr[i] the train holds a platform
        change[dep[i] + 1] -= 1       # it still holds it at dep[i]; the platform is free from dep[i] + 1

    platforms = best = 0
    for t in range(2360):             # walk the day from time 0 to 2359
        platforms += change[t]        # trains at the station at time t
        best = max(best, platforms)

    print(best)


main()
