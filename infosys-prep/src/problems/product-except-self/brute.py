# Brute force: for each position i, multiply all the other numbers together
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

answer = [0] * n
for i in range(n):
    product = 1
    for j in range(n):
        if j != i:                            # skip the number at position i itself
            product *= numbers[j]
    answer[i] = product

print(' '.join(map(str, answer)))
