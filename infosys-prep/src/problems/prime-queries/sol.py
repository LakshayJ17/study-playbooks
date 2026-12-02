query_count = int(input())                     # how many queries
queries = []
for i in range(query_count):
    low, high = map(int, input().split())      # count the primes from low to high
    queries.append((low, high))

limit = max(high for low, high in queries)     # we only need primes up to the biggest high

# is_prime[number] is 1 if number is prime, 0 if not. Start with "maybe prime" everywhere.
is_prime = bytearray([1]) * (limit + 1)
is_prime[0] = 0                                # 0 and 1 are not prime
is_prime[1] = 0
i = 2
while i * i <= limit:
    if is_prime[i]:                            # i was never crossed out, so i is prime
        # cross out i*i, i*i + i, i*i + 2i, ... up to limit in one line:
        # [i*i::i] picks every i-th box from i*i on, and bytes(k) is k zeros
        is_prime[i * i::i] = bytes(len(range(i * i, limit + 1, i)))
    i += 1

# count[number] = how many primes there are from 1 to number
count = [0] * (limit + 1)
for number in range(1, limit + 1):
    count[number] = count[number - 1] + is_prime[number]

answers = []
for low, high in queries:
    # (primes from 1 to high) minus (primes from 1 to low - 1) = primes from low to high
    answers.append(count[high] - count[low - 1])
print('\n'.join(map(str, answers)))
