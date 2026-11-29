import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = sorted(map(int, data[1:1 + n]))   # equal values now sit side by side

    # a run longer than half the list must cover the middle place, so only a[n // 2] can be the answer
    candidate = a[n // 2]
    total = 0
    for x in a:
        if x == candidate:
            total += 1
    print(candidate if total > n // 2 else -1)


main()
