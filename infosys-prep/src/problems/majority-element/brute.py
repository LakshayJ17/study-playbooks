# Brute force: for each number, count its copies by scanning the whole list.
n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

answer = -1
for number in numbers:              # each number is a possible answer
    total = 0
    for other in numbers:           # count its copies by scanning the whole list
        if other == number:
            total += 1
    if total > n // 2:              # more than half: with n = 7, n // 2 = 3, so 4 or more
        answer = number
        break
print(answer)
