# Brute force: selection sort, putting the smallest remaining number into each position
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))     # each number is 0, 1 or 2

for i in range(n):
    min_at = i                                # position of the smallest number from i to the end
    for j in range(i + 1, n):
        if numbers[j] < numbers[min_at]:
            min_at = j
    numbers[i], numbers[min_at] = numbers[min_at], numbers[i]   # put that smallest number at position i

print(' '.join(map(str, numbers)))
