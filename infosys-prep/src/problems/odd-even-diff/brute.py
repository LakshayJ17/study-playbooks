# Brute force: copy the even-position and odd-position numbers into two lists, then add up each list
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

evens = []                                    # copies of the numbers at positions 0, 2, 4, ...
odds = []                                     # copies of the numbers at positions 1, 3, 5, ...
for i in range(n):
    if i % 2 == 0:
        evens.append(numbers[i])
    else:
        odds.append(numbers[i])

even_sum = 0
for number in evens:
    even_sum += number
odd_sum = 0
for number in odds:
    odd_sum += number
print(even_sum - odd_sum)
