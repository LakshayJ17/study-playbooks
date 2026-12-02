# Another way: no % test. Jump straight to the even positions (step 2 from 0), then to the odd ones (step 2 from 1).
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

even_sum = 0
for i in range(0, n, 2):                      # i = 0, 2, 4, ...
    even_sum += numbers[i]

odd_sum = 0
for i in range(1, n, 2):                      # i = 1, 3, 5, ...
    odd_sum += numbers[i]

print(even_sum - odd_sum)
