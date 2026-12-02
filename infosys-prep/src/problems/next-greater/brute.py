# Brute force: from each position, scan right for the first bigger number
n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

answer = [-1] * n                             # -1 until we find a bigger number
for i in range(n):
    for j in range(i + 1, n):                 # scan to the right of position i
        if numbers[j] > numbers[i]:
            answer[i] = numbers[j]            # the first bigger number: stop looking
            break

print(' '.join(map(str, answer)))
