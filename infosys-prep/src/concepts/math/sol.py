MOD = 10**9 + 7


def gcd(first, second):
    # Euclid: gcd(first, second) = gcd(second, first % second); stop when second becomes 0
    while second:
        first, second = second, first % second
    return first


def count_primes(limit):
    # sieve of Eratosthenes: cross out the multiples of each prime
    if limit < 2:
        return 0
    is_prime = [True] * (limit + 1)          # is_prime[i] = True while number i is not crossed out
    is_prime[0] = is_prime[1] = False
    i = 2
    while i * i <= limit:
        if is_prime[i]:
            for multiple in range(i * i, limit + 1, i):   # smaller multiples were already crossed out
                is_prime[multiple] = False
        i += 1
    return sum(is_prime)       # True counts as 1, so this counts what is left uncrossed


def power(base, exponent, mod):
    # fast power: square the base, and multiply it in when the current bit of exponent is 1
    result = 1
    base %= mod
    while exponent > 0:
        if exponent & 1:
            result = result * base % mod
        base = base * base % mod
        exponent >>= 1               # drop the bit we just used
    return result


first, second, limit = map(int, input().split())
gcd_value = gcd(first, second)
print(gcd_value)
print(first // gcd_value * second)    # lcm: divide first so the middle value stays small
print(count_primes(limit))
print(power(first, second, MOD))
