import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))

    total = sum(a)
    if total % 2 == 1:
        print("No")                   # an odd total cannot be cut into two equal whole halves
        return
    target = total // 2               # one part must add up to exactly half

    # dp[s] = True when some of the numbers seen so far add up to exactly s
    dp = [False] * (target + 1)
    dp[0] = True                      # pick nothing: the sum is 0
    for x in a:
        # walk s DOWNWARDS, so dp[s - x] still means "without x": each number is used at most once
        for s in range(target, x - 1, -1):
            if dp[s - x]:
                dp[s] = True          # take the old way to make s - x, and add x

    print("Yes" if dp[target] else "No")


main()
