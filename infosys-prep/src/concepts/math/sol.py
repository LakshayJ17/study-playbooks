import sys

MOD = 10**9 + 7


def gcd(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b); stop when b becomes 0
    while b:
        a, b = b, a % b
    return a


def count_primes(n):
    # sieve of Eratosthenes: cross out multiples of each prime
    if n < 2:
        return 0
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    i = 2
    while i * i <= n:
        if is_prime[i]:
            for j in range(i * i, n + 1, i):   # smaller multiples were already crossed out
                is_prime[j] = False
        i += 1
    return sum(is_prime)       # True counts as 1, so this counts what is left uncrossed


def power(base, exp, mod):
    # fast power: square the base, multiply it in when the current bit of exp is 1
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = result * base % mod
        base = base * base % mod
        exp >>= 1
    return result


def main():
    data = sys.stdin.read().split()
    a, b, n = int(data[0]), int(data[1]), int(data[2])
    g = gcd(a, b)
    print(g)
    print(a // g * b)            # lcm: divide first so the middle value stays small
    print(count_primes(n))
    print(power(a, b, MOD))


main()
