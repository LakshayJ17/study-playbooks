import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    INF = float('inf')
    best = [INF] * n        # best[i] = fewest jumps to reach place i (INF = not reached)
    best[0] = 0
    for i in range(n):                      # places from left to right
        if best[i] == INF:
            continue                        # place i cannot be reached, so we cannot jump from it
        for step in range(1, a[i] + 1):     # try every jump length from place i
            j = i + step
            if j >= n:
                break
            best[j] = min(best[j], best[i] + 1)

    print(best[n - 1] if best[n - 1] != INF else -1)


main()
