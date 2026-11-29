import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    gifts = list(map(int, data[2:2 + n]))

    if k > n:                       # cannot make k non-empty boxes
        print(-1)
        return

    # dp[b][i] = best total for the first i gifts packed into b boxes (-1 = impossible)
    dp = [[-1] * (n + 1) for _ in range(k + 1)]
    dp[0][0] = 0

    for b in range(1, k + 1):
        for i in range(b, n + 1):
            seen = set()            # types already inside the last box (gifts j .. i-1)
            distinct = 0            # how many different types the last box holds
            best = -1
            for j in range(i - 1, b - 2, -1):     # last box starts at j
                if gifts[j] not in seen:          # grow the last box one gift to the left
                    seen.add(gifts[j])
                    distinct += 1
                if dp[b - 1][j] >= 0:
                    best = max(best, dp[b - 1][j] + distinct)
            dp[b][i] = best

    print(dp[k][n])


main()
