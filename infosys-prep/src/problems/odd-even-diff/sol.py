n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

even_sum = 0                                  # the total at positions 0, 2, 4, ...
odd_sum = 0                                   # the total at positions 1, 3, 5, ...
for i in range(n):
    if i % 2 == 0:                            # remainder 0 when divided by 2: an even position
        even_sum += numbers[i]
    else:
        odd_sum += numbers[i]

print(even_sum - odd_sum)
