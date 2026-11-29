import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    leaders = [a[n - 1]]          # the last number has nothing to its right, so it is always a leader
    best = a[n - 1]               # the biggest number to the right of place i (so far)
    for i in range(n - 2, -1, -1):        # walk from the second-last place down to place 0
        if a[i] > best:                   # bigger than everything to its right: a leader
            leaders.append(a[i])
            best = a[i]                   # it is also the new biggest for the places further left

    leaders.reverse()             # we found them right to left; print them in the array's order
    print(' '.join(map(str, leaders)))


main()
