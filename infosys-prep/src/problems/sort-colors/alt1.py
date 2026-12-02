# Another way: counting. Count the 0s, 1s and 2s, then write them back in order.
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))     # each number is 0, 1 or 2

# pass 1: count[value] = how many times value (0, 1 or 2) appears
count = [0, 0, 0]
for number in numbers:
    count[number] += 1

# pass 2: write count[0] zeros, then count[1] ones, then count[2] twos
position = 0
for value in range(3):
    for copy in range(count[value]):
        numbers[position] = value
        position += 1

print(' '.join(map(str, numbers)))
