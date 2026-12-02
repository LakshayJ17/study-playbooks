n = int(input())                             # n = how many numbers
numbers = sorted(map(int, input().split()))  # equal values now sit side by side

# a run longer than half the list must cover the middle position, so only numbers[n // 2] can be the answer
candidate = numbers[n // 2]
total = 0
for number in numbers:
    if number == candidate:
        total += 1
print(candidate if total > n // 2 else -1)
