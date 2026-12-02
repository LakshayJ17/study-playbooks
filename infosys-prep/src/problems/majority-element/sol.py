n = int(input())                             # n = how many numbers
numbers = list(map(int, input().split()))

count = {}                          # count[value] = how many times the value appears
for number in numbers:
    count[number] = count.get(number, 0) + 1

answer = -1                         # -1 means "no majority" (numbers are never negative)
for value in count:
    if count[value] > n // 2:       # more than half: with n = 7, n // 2 = 3, so 4 or more
        answer = value
        break                       # only one value can be more than half
print(answer)
