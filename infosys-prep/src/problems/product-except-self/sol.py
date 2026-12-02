n = int(input())                              # n = how many numbers
numbers = list(map(int, input().split()))

# before[i] = product of all the numbers BEFORE position i (1 if nothing is before it)
before = [1] * n
for i in range(1, n):
    before[i] = before[i - 1] * numbers[i - 1]

# after[i] = product of all the numbers AFTER position i (1 if nothing is after it)
after = [1] * n
for i in range(n - 2, -1, -1):
    after[i] = after[i + 1] * numbers[i + 1]

answer = [0] * n
for i in range(n):
    answer[i] = before[i] * after[i]          # (everything before i) times (everything after i)

print(' '.join(map(str, answer)))
