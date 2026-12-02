# Brute force: for every window, scan its numbers for the biggest
n, width = map(int, input().split())          # n = how many numbers, width = how many numbers fit in one window
numbers = list(map(int, input().split()))

answers = []
for start in range(n - width + 1):            # the window is positions start .. start + width - 1
    biggest = numbers[start]
    for j in range(start + 1, start + width):
        if numbers[j] > biggest:
            biggest = numbers[j]
    answers.append(biggest)

print(' '.join(map(str, answers)))
