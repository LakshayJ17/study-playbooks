import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])

    # fact[i] = i! % MOD, for i = 0 .. n
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD

    # inv[i] = the number that undoes "times i!" under % MOD
    # (Fermat's rule: x to the power MOD - 2 undoes x, because MOD is prime)
    inv = [1] * (n + 1)
    inv[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv[i - 1] = inv[i] * i % MOD

    total = 0
    for k in range(n // 2 + 1):       # k = how many 2-steps the way uses
        moves = n - k                 # k two-steps and n - 2k one-steps
        # pick which k of the moves are the 2-steps: C(moves, k) = moves! / (k! (moves - k)!)
        ways = fact[moves] * inv[k] % MOD * inv[moves - k] % MOD
        total = (total + ways) % MOD

    print(total)


main()
