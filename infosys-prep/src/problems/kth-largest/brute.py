# Brute force: find and remove the biggest number k - 1 times; the biggest left is the answer.
n, k = map(int, input().split())             # n = how many numbers; we want the k-th biggest
numbers = list(map(int, input().split()))

for _ in range(k - 1):             # remove the biggest number, k - 1 times
    biggest = 0                    # position of the biggest number left
    for i in range(1, len(numbers)):
        if numbers[i] > numbers[biggest]:
            biggest = i
    numbers.pop(biggest)

print(max(numbers))                # the biggest one left is the k-th biggest
