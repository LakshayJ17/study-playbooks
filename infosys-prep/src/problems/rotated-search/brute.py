# Brute force: check every number from left to right
n, target = map(int, input().split())        # n = how many numbers
numbers = list(map(int, input().split()))

answer = -1                    # stays -1 if the target is not in the list
for i in range(n):
    if numbers[i] == target:
        answer = i             # found it: remember the position and stop
        break

print(answer)
