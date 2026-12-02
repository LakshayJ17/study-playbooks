# Another way: sieve once, keep the primes in a sorted list, and count the ones from low to high with binary search.
from bisect import bisect_left, bisect_right

query_count = int(input())                     # how many queries
queries = []
for i in range(query_count):
    low, high = map(int, input().split())
    queries.append((low, high))

limit = max(high for low, high in queries)     # we only need primes up to the biggest high

is_prime = bytearray([1]) * (limit + 1)
is_prime[0] = 0
is_prime[1] = 0
i = 2
while i * i <= limit:
    if is_prime[i]:
        is_prime[i * i::i] = bytes(len(range(i * i, limit + 1, i)))   # cross out i*i, i*i + i, ...
    i += 1

primes = [number for number in range(limit + 1) if is_prime[number]]   # 2, 3, 5, 7, ... in increasing order

answers = []
for low, high in queries:
    # bisect_left(primes, low): how many primes are smaller than low
    # bisect_right(primes, high): how many primes are at most high
    answers.append(bisect_right(primes, high) - bisect_left(primes, low))
print('\n'.join(map(str, answers)))
