# Brute force: for each query, test every number from low to high by trying its divisors
def is_prime(number):
    if number < 2:
        return False                  # 0 and 1 are not prime
    divisor = 2
    while divisor * divisor <= number:    # a divisor bigger than the square root pairs with one smaller than it
        if number % divisor == 0:
            return False              # divisor divides number, so number is not prime
        divisor += 1
    return True


query_count = int(input())            # how many queries
answers = []
for i in range(query_count):
    low, high = map(int, input().split())
    primes_found = 0
    for number in range(low, high + 1):   # walk every number in the range
        if is_prime(number):
            primes_found += 1
    answers.append(primes_found)
print('\n'.join(map(str, answers)))
