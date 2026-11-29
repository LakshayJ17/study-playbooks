import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    queries = []
    for i in range(q):
        queries.append((int(data[1 + 2 * i]), int(data[2 + 2 * i])))

    # we only need primes up to the biggest R
    n = max(r for l, r in queries)

    # is_prime[x] is 1 if x is prime, 0 if not. Start with "all prime".
    is_prime = bytearray([1]) * (n + 1)
    is_prime[0] = 0
    is_prime[1] = 0
    i = 2
    while i * i <= n:
        if is_prime[i]:
            # cross out i*i, i*i + i, i*i + 2i, ... up to n in one line:
            # bytes(k) is k zeros, and [i*i::i] is every i-th box from i*i
            is_prime[i * i::i] = bytes(len(range(i * i, n + 1, i)))
        i += 1

    # count[x] = how many primes there are from 1 to x
    count = [0] * (n + 1)
    for x in range(1, n + 1):
        count[x] = count[x - 1] + is_prime[x]

    out = []
    for l, r in queries:
        # primes up to R, minus the primes before L
        out.append(count[r] - count[l - 1])
    print('\n'.join(map(str, out)))


main()
