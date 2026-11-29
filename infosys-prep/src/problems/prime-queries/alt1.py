# Another way: sieve once, keep the primes in a sorted list, and count the ones from l to r with binary search.
import sys
from bisect import bisect_left, bisect_right


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    queries = []
    for i in range(q):
        queries.append((int(data[1 + 2 * i]), int(data[2 + 2 * i])))

    n = max(r for l, r in queries)    # we only need primes up to the biggest R

    is_prime = bytearray([1]) * (n + 1)
    is_prime[0] = 0
    is_prime[1] = 0
    i = 2
    while i * i <= n:
        if is_prime[i]:
            is_prime[i * i::i] = bytes(len(range(i * i, n + 1, i)))   # cross out i*i, i*i + i, ...
        i += 1

    primes = [x for x in range(n + 1) if is_prime[x]]   # 2, 3, 5, 7, ... in increasing order

    out = []
    for l, r in queries:
        # bisect_left(primes, l): how many primes are smaller than l
        # bisect_right(primes, r): how many primes are at most r
        out.append(bisect_right(primes, r) - bisect_left(primes, l))
    print('\n'.join(map(str, out)))


main()
