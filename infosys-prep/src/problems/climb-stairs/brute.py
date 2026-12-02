# Brute force: plain recursion ways(n) = ways(n - 1) + ways(n - 2), with no table
MOD = 1000000007


def ways(n):
    # the number of ways to climb n steps, worked out again on every call
    if n <= 2:
        return n                         # ways(1) = 1 ("1"), ways(2) = 2 ("1+1" or "2")
    return ways(n - 1) + ways(n - 2)     # the last move was a 1-step or a 2-step


n = int(input())                         # n = how many steps
print(ways(n) % MOD)
