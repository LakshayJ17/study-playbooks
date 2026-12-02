import sys

MOD = 1000000007


def ways(n):
    # the number of ways to climb n steps, worked out again on every call (no table)
    if n <= 2:
        return n                         # ways(1) = 1 ("1"), ways(2) = 2 ("1+1" or "2")
    return ways(n - 1) + ways(n - 2)     # the last move was 1 step or 2 steps


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(ways(n) % MOD)


main()
